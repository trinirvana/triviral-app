import type {
  CaptionTemplate,
  GeneratorInput,
  KnowledgeEntry,
  LanguageMode,
  Tone,
} from "../data/types";
import { CTA_TEXT, CTA_TEXT_TH, getHashtags, library } from "../data/options";

export interface GeneratedCaption {
  entryId: string;
  entryTitle: string;
  source: string;
  text: string;
  charCount: number;
  score: number;
  warning?: string;
}

/** Deterministic hash for stable shuffling per input combo */
function hash(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function scoreTemplate(t: CaptionTemplate, input: GeneratorInput): number {
  let score = 0;
  if (t.platforms.includes(input.platform)) score += 3;
  if (t.media.includes(input.media)) score += 3;
  if (t.disciplines.includes(input.discipline)) score += 2;
  if (t.vibes.includes(input.vibe)) score += 4;
  if (input.cta === "none" || t.ctas.length === 0 || t.ctas.includes(input.cta))
    score += 2;
  return score;
}

const TONE_OPENERS: Record<Tone, string[]> = {
  coach: ["Coach's corner:", "Here's what the research says:", "Straight from the training plan:", "From the coach's notebook:", "Quick lesson from the training log:", "Listen up, athlete:"],
  friendly: ["Okay, real talk:", "Can we chat about this?", "Fellow tri nerd here —", "Tri friend, we need to talk:", "Honest training moment:", "From one age-grouper to another —"],
  hype: ["LET'S GO.", "This is your sign.", "Read this before your next session.", "This one's for the 5 AM crew.", "Save this for race week.", "Your future self is watching."],
  nerd: ["Data drop incoming:", "The numbers don't lie:", "Peer-reviewed and sweat-approved:", "The research is in:", "Sports science, simplified:", "A quick look at the data:"],
};

const TONE_OPENERS_TH: Record<Tone, string[]> = {
  coach: ["มุมโค้ช:", "นี่คือสิ่งที่งานวิจัยบอก:", "ตรงจากแผนซ้อมเลย:", "จากสมุดโค้ช:", "บทเรียนจากไดอารี่การซ้อม:", "ฟังนะ นักกีฬา:"],
  friendly: ["เอาจริงๆ นะ:", "มาคุยกันหน่อยไหม?", "คนบ้าไตรกีฬาเหมือนกันนี่แหละ —", "เพื่อนไตร มาคุยกัน:", "โมเมนต์ซ้อมแบบจริงจัง:", "จาก age-grouper สู่ age-grouper ด้วยกัน —"],
  hype: ["ไปกันเลย.", "นี่แหละสัญญาณของคุณ", "อ่านก่อนซ้อมรอบหน้า", "อันนี้สำหรับแก๊งตี 5", "เซฟไว้สำหรับสัปดาห์แข่ง", "ตัวคุณในอนาคตกำลังดูอยู่"],
  nerd: ["ข้อมูลมาแล้ว:", "ตัวเลขไม่เคยโกหก:", "ผ่านการพิสูจน์ทั้งในวารสารและในลานซ้อม:", "งานวิจัยออกแล้ว:", "วิทยาศาสตร์กีฬา แบบเข้าใจง่าย:", "ลองดูข้อมูลกันหน่อย:"],
};

function applyTone(
  text: string,
  tone: Tone,
  seed: number,
  language: LanguageMode,
): string {
  if (tone === "coach") return text; // templates default to coach voice
  const openersEn = TONE_OPENERS[tone];
  const openersTh = TONE_OPENERS_TH[tone];
  const openerEn = openersEn[seed % openersEn.length];
  const openerTh = openersTh[seed % openersTh.length];
  const opener =
    language === "th"
      ? openerTh
      : language === "bilingual"
        ? `${openerTh}\n${openerEn}`
        : openerEn;
  return `${opener}\n\n${text}`;
}

function injectContext(text: string, context: string): string {
  const ctx = context.trim();
  if (text.includes("{context}")) {
    return text.replaceAll("{context}", ctx ? ctx : "");
  }
  return ctx ? `${text}\n\n${ctx}` : text;
}

/** Build caption text from a template honoring the language mode. */
function buildTemplateText(
  t: CaptionTemplate,
  input: GeneratorInput,
): string {
  const hookEn = t.hook;
  const bodyEn = injectContext(t.body, input.context);
  const hookTh = t.hookTh;
  const bodyTh = injectContext(t.bodyTh, input.context);

  switch (input.language) {
    case "th":
      return `${hookTh}\n\n${bodyTh}`;
    case "en":
      return `${hookEn}\n\n${bodyEn}`;
    case "bilingual":
    default:
      // Thai first, then the English version
      return `${hookTh}\n${hookEn}\n\n${bodyTh}\n\n➖ English ➖\n\n${bodyEn}`;
  }
}

function buildCtaLine(input: GeneratorInput): string {
  if (input.cta === "none") return "";
  const en = CTA_TEXT[input.cta];
  const th = CTA_TEXT_TH[input.cta];
  switch (input.language) {
    case "th":
      return th;
    case "bilingual":
      return `${th}\n${en}`;
    case "en":
    default:
      return en;
  }
}

export function generateCaptions(
  input: GeneratorInput,
  count = 5,
): GeneratedCaption[] {
  const seedBase = hash(JSON.stringify({ ...input, context: "" }));

  // Gather matching (entry, template) pairs
  const scored: { entry: KnowledgeEntry; t: CaptionTemplate; score: number }[] =
    [];
  for (const entry of library) {
    if (input.pillar !== "any" && entry.pillar !== input.pillar) continue;
    for (const t of entry.templates) {
      // hard requirement: template must support the platform or media OR be flexible
      const s = scoreTemplate(t, input);
      if (s <= 0) continue;
      // require at least platform or media match for relevance
      if (!t.platforms.includes(input.platform) && !t.media.includes(input.media))
        continue;
      scored.push({ entry, t, score: s });
    }
  }

  // Stable pseudo-random ordering within score bands
  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    const ha = hash(a.entry.id + a.t.hook + seedBase);
    const hb = hash(b.entry.id + b.t.hook + seedBase);
    return ha - hb;
  });

  const ctaLine = buildCtaLine(input);
  const hashtags = getHashtags(input.platform, input.discipline);

  return scored.slice(0, count).map(({ entry, t, score }, i) => {
    let text = buildTemplateText(t, input);
    text = applyTone(text, input.tone, seedBase + i, input.language);
    if (ctaLine) text += `\n\n${ctaLine}`;
    if (hashtags && input.platform !== "twitter" && input.platform !== "linkedin")
      text += `\n\n${hashtags}`;

    // tidy up double blank lines left by empty context
    text = text.replace(/\n{3,}/g, "\n\n").trim();

    let warning: string | undefined;
    if (input.platform === "twitter" && text.length > 280)
      warning = "Over 280 chars — trim for X or split into a thread 🧵";

    return {
      entryId: entry.id,
      entryTitle: entry.title,
      source: entry.source,
      text,
      charCount: text.length,
      score,
      warning,
    };
  });
}
