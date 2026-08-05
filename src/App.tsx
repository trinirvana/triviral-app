import { useMemo, useState } from "react";
import type {
  CTA,
  Discipline,
  GeneratorInput,
  LanguageMode,
  MediaType,
  Pillar,
  Platform,
  Tone,
  Vibe,
} from "./data/types";
import { library, PLATFORM_LABELS } from "./data/options";
import { COACH } from "./data/coachConfig";
import { generateCaptions, type GeneratedCaption } from "./lib/engine";
import { remixCaption } from "./lib/remix";

const PILLAR_LABELS: Record<Pillar | "any", string> = {
  any: "🎯 Any topic",
  "training-science": "🧠 Training Science",
  "tech-gear": "⚙️ Tech & Gear",
  conditions: "🌦️ Conditions & Terrain",
  motivation: "💪 Motivation & Mindset",
  nutrition: "🥗 Nutrition & Recovery",
  racing: "🏁 Racing",
  "data-metrics": "📊 Data & Metrics",
  "pro-spotlight": "🎽 Pro Spotlight",
  "injury-prevention": "🩹 Injury Prevention",
  "beginner-start": "🌱 Beginner Start",
  "hyrox-hybrid": "🛷 HYROX & Hybrid",
  "coach-sam": "🎖️ Coach Sam",
  "race-countdown": "⏳ Race Countdown",
};

const MEDIA_LABELS: Record<MediaType, string> = {
  photo: "📷 Photo",
  carousel: "🖼️ Carousel",
  reel: "🎬 Reel / Video",
  story: "⏱️ Story",
  text: "📝 Text-only",
};

const DISCIPLINE_LABELS: Record<Discipline, string> = {
  swim: "🏊 Swim",
  bike: "🚴 Bike",
  run: "🏃 Run",
  brick: "🧱 Brick",
  race: "🏁 Race day",
  recovery: "😴 Recovery",
  hyrox: "🛷 HYROX",
  general: "🎯 General",
};

const VIBE_LABELS: Record<Vibe, string> = {
  educate: "🎓 Educate",
  motivate: "🔥 Motivate",
  entertain: "😂 Entertain",
  "hot-take": "🌶️ Hot take",
  story: "📖 Personal story",
  sell: "💼 Sell / Promote",
};

const CTA_LABELS: Record<CTA, string> = {
  none: "🚫 None",
  follow: "➕ Follow for more",
  "comment-pb": "💬 Comment your PB",
  "comment-link": "👇 Link in first comment",
  save: "📌 Save this",
  "link-bio": "🔗 Link in bio",
  dm: '📩 DM "PLAN" to coach',
  "tag-partner": "👯 Tag a training partner",
  share: "🔁 Share / repost",
};

const TONE_LABELS: Record<Tone, string> = {
  coach: "🎓 Coach authority",
  friendly: "😊 Friendly",
  hype: "🚀 Hype",
  nerd: "🤓 Data nerd",
};

const LANGUAGE_LABELS: Record<LanguageMode, string> = {
  bilingual: "🇹🇭🇬🇧 Bilingual (ไทย + English)",
  th: "🇹🇭 Thai only (ไทย)",
  en: "🇬🇧 English only",
};

function Select<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: Record<T, string> | [T, string][];
  onChange: (v: T) => void;
}) {
  const entries: [T, string][] = Array.isArray(options)
    ? options
    : (Object.entries(options) as [T, string][]);
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
      >
        {entries.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </label>
  );
}

function CaptionCard({
  caption,
  input,
}: {
  caption: GeneratedCaption;
  input: GeneratorInput;
}) {
  const [copied, setCopied] = useState(false);
  const [text, setText] = useState(caption.text);
  const [remixing, setRemixing] = useState(false);
  const [remixError, setRemixError] = useState<string | null>(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // fallback
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  const remix = async () => {
    setRemixing(true);
    setRemixError(null);
    try {
      const out = await remixCaption(text, input);
      setText(out);
    } catch (e) {
      setRemixError(e instanceof Error ? e.message : "Remix failed");
    } finally {
      setRemixing(false);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div>
          <span className="text-sm font-semibold text-slate-800">
            {caption.entryTitle}
          </span>
          <span className="ml-2 text-xs text-slate-400">
            {caption.charCount} chars
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={remix}
            disabled={remixing}
            className="rounded-lg bg-violet-100 px-3 py-1.5 text-xs font-semibold text-violet-700 hover:bg-violet-200 disabled:opacity-50"
            title="Rewrite this caption with AI"
          >
            {remixing ? "Remixing…" : "✨ AI Remix"}
          </button>
          <button
            onClick={copy}
            className="rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700"
          >
            {copied ? "✅ Copied!" : "📋 Copy"}
          </button>
        </div>
      </div>
      <pre className="whitespace-pre-wrap rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
        {text}
      </pre>
      {caption.warning && (
        <p className="mt-2 text-xs font-medium text-amber-600">
          ⚠️ {caption.warning}
        </p>
      )}
      {remixError && (
        <p className="mt-2 text-xs font-medium text-rose-600">⚠️ {remixError}</p>
      )}
      <p className="mt-2 text-xs italic text-slate-400">
        Source: {caption.source}
      </p>
    </div>
  );
}

function LibraryBrowser() {
  const [query, setQuery] = useState("");
  const [pillarFilter, setPillarFilter] = useState<Pillar | "any">("any");
  const [openId, setOpenId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return library.filter(
      (e) =>
        (pillarFilter === "any" || e.pillar === pillarFilter) &&
        (!q ||
          e.title.toLowerCase().includes(q) ||
          e.summary.toLowerCase().includes(q) ||
          e.keyFacts.some((f) => f.toLowerCase().includes(q))),
    );
  }, [query, pillarFilter]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search the mega library… (e.g. 80/20, FTP, Kona)"
          className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
        />
        <select
          value={pillarFilter}
          onChange={(e) => setPillarFilter(e.target.value as Pillar | "any")}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm"
        >
          {Object.entries(PILLAR_LABELS).map(([v, l]) => (
            <option key={v} value={v}>
              {l}
            </option>
          ))}
        </select>
      </div>
      <p className="text-xs text-slate-500">
        {filtered.length} knowledge entries ·{" "}
        {library.reduce((n, e) => n + e.templates.length, 0)} caption templates
        in the mega library
      </p>
      <div className="grid gap-3 md:grid-cols-2">
        {filtered.map((e) => (
          <div
            key={e.id}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <button
              onClick={() => setOpenId(openId === e.id ? null : e.id)}
              className="w-full text-left"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-slate-800">{e.title}</h3>
                <span className="text-slate-400">
                  {openId === e.id ? "−" : "+"}
                </span>
              </div>
              <span className="mt-1 inline-block rounded-full bg-sky-100 px-2 py-0.5 text-xs font-medium text-sky-700">
                {PILLAR_LABELS[e.pillar]}
              </span>
            </button>
            {openId === e.id && (
              <div className="mt-3 space-y-2">
                <p className="text-sm text-slate-600">{e.summary}</p>
                <ul className="list-inside list-disc space-y-1 text-sm text-slate-600">
                  {e.keyFacts.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
                <p className="text-xs italic text-slate-400">
                  Source: {e.source} · {e.templates.length} templates
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState<"generator" | "library">("generator");
  const [input, setInput] = useState<GeneratorInput>({
    platform: "instagram",
    media: "carousel",
    discipline: "general",
    pillar: "any",
    vibe: "educate",
    cta: "save",
    tone: "coach",
    language: "bilingual",
    context: "",
  });
  const [results, setResults] = useState<GeneratedCaption[]>([]);
  const [generated, setGenerated] = useState(false);

  const set = <K extends keyof GeneratorInput>(
    key: K,
    value: GeneratorInput[K],
  ) => setInput((prev) => ({ ...prev, [key]: value }));

  const generate = () => {
    setResults(generateCaptions(input, 5));
    setGenerated(true);
  };

  const generateMore = () => {
    setResults(generateCaptions(input, results.length + 5));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-cyan-50">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
            🏊🚴🏃 TriViral
            <span className="ml-2 text-sm font-medium text-slate-500">
              {COACH.brand} Caption Engine
            </span>
          </h1>
          <nav className="flex gap-2">
            {(["generator", "library"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${
                  tab === t
                    ? "bg-sky-600 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {t === "generator" ? "⚡ Generator" : "📚 Mega Library"}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {tab === "generator" ? (
          <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm lg:sticky lg:top-6 lg:self-start">
              <h2 className="font-bold text-slate-800">🎛️ Your post inputs</h2>
              <Select
                label="Platform"
                value={input.platform}
                options={PLATFORM_LABELS}
                onChange={(v: Platform) => set("platform", v)}
              />
              <Select
                label="Media type"
                value={input.media}
                options={MEDIA_LABELS}
                onChange={(v: MediaType) => set("media", v)}
              />
              <Select
                label="Discipline"
                value={input.discipline}
                options={DISCIPLINE_LABELS}
                onChange={(v: Discipline) => set("discipline", v)}
              />
              <Select
                label="Content pillar"
                value={input.pillar}
                options={PILLAR_LABELS}
                onChange={(v: Pillar | "any") => set("pillar", v)}
              />
              <Select
                label="Goal / Vibe"
                value={input.vibe}
                options={VIBE_LABELS}
                onChange={(v: Vibe) => set("vibe", v)}
              />
              <Select
                label="Call to action"
                value={input.cta}
                options={CTA_LABELS}
                onChange={(v: CTA) => set("cta", v)}
              />
              <Select
                label="Tone"
                value={input.tone}
                options={TONE_LABELS}
                onChange={(v: Tone) => set("tone", v)}
              />
              <Select
                label="Language / ภาษา"
                value={input.language}
                options={LANGUAGE_LABELS}
                onChange={(v: LanguageMode) => set("language", v)}
              />
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Your stat / story (optional)
                </span>
                <textarea
                  value={input.context}
                  onChange={(e) => set("context", e.target.value)}
                  rows={3}
                  placeholder='e.g. "Just hit 300W FTP after 6 weeks of sweet spot"'
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </label>
              <button
                onClick={generate}
                className="w-full rounded-lg bg-gradient-to-r from-sky-600 to-cyan-500 px-4 py-2.5 font-bold text-white shadow hover:from-sky-700 hover:to-cyan-600"
              >
                ⚡ Generate captions
              </button>
            </div>

            <div className="space-y-4">
              {!generated && (
                <div className="rounded-xl border border-dashed border-slate-300 bg-white/60 p-10 text-center text-slate-500">
                  <p className="text-4xl">🏁</p>
                  <p className="mt-2 font-medium">
                    Pick your inputs and hit Generate.
                  </p>
                  <p className="mt-1 text-sm">
                    Captions are built from a research-backed library covering
                    80/20, the Norwegian method, aero science, fueling, pro
                    systems and more.
                  </p>
                </div>
              )}
              {generated && results.length === 0 && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-center text-amber-700">
                  No templates matched that exact combo — try “Any topic” or a
                  different vibe/media.
                </div>
              )}
              {results.map((c, i) => (
                <CaptionCard key={`${c.entryId}-${i}`} caption={c} input={input} />
              ))}
              {generated && results.length > 0 && (
                <button
                  onClick={generateMore}
                  className="w-full rounded-lg border-2 border-dashed border-slate-300 bg-white/60 px-4 py-3 text-sm font-semibold text-slate-600 hover:border-sky-400 hover:bg-white"
                >
                  ➕ Generate 5 more
                </button>
              )}
            </div>
          </div>
        ) : (
          <LibraryBrowser />
        )}
      </main>

      <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-400">
        TriViral — captions grounded in triathlon research & coaching practice.
        Verify stats before publishing. Not medical advice.
      </footer>
    </div>
  );
}
