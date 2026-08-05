export type Platform =
  | "instagram"
  | "tiktok"
  | "twitter"
  | "facebook"
  | "linkedin"
  | "youtube";

export type MediaType = "photo" | "carousel" | "reel" | "story" | "text";

export type Discipline =
  | "swim"
  | "bike"
  | "run"
  | "brick"
  | "race"
  | "recovery"
  | "hyrox"
  | "general";

export type Pillar =
  | "training-science"
  | "tech-gear"
  | "conditions"
  | "motivation"
  | "nutrition"
  | "racing"
  | "data-metrics"
  | "pro-spotlight"
  | "injury-prevention"
  | "beginner-start"
  | "hyrox-hybrid"
  | "coach-sam"
  | "race-countdown";

export type Vibe =
  | "educate"
  | "motivate"
  | "entertain"
  | "hot-take"
  | "story"
  | "sell";

export type CTA =
  | "none"
  | "follow"
  | "comment-pb"
  | "comment-link"
  | "save"
  | "link-bio"
  | "dm"
  | "tag-partner"
  | "share";

export type Tone = "coach" | "friendly" | "hype" | "nerd";

export type LanguageMode = "bilingual" | "th" | "en";

export interface CaptionTemplate {
  hook: string;
  hookTh: string; // Thai translation of hook (line-aligned with hook)
  body: string;
  bodyTh: string; // Thai translation of body (line-aligned with body, keeps {context})
  platforms: Platform[];
  media: MediaType[];
  disciplines: Discipline[];
  vibes: Vibe[];
  ctas: CTA[]; // CTAs that pair well; empty = any
  variables?: string[]; // e.g. ["stat", "time"]
}

export interface KnowledgeEntry {
  id: string;
  pillar: Pillar;
  title: string;
  summary: string;
  keyFacts: string[];
  source: string;
  templates: CaptionTemplate[];
}

export interface GeneratorInput {
  platform: Platform;
  media: MediaType;
  discipline: Discipline;
  pillar: Pillar | "any";
  vibe: Vibe;
  cta: CTA;
  tone: Tone;
  language: LanguageMode; // bilingual = Thai line then English line
  context: string; // free-text stat/story injected into {context}
}
