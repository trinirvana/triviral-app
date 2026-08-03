import type { CTA, Discipline, Platform } from "./types";
import { trainingScience } from "./library/trainingScience";
import { techGear } from "./library/techGear";
import { conditions } from "./library/conditions";
import { nutrition } from "./library/nutrition";
import { motivation } from "./library/motivation";
import { racing } from "./library/racing";
import { dataMetrics } from "./library/dataMetrics";
import { proSpotlight } from "./library/proSpotlight";
import { injuryPrevention } from "./library/injuryPrevention";
import { beginner } from "./library/beginner";

export const library = [
  ...trainingScience,
  ...techGear,
  ...conditions,
  ...nutrition,
  ...motivation,
  ...racing,
  ...dataMetrics,
  ...proSpotlight,
  ...injuryPrevention,
  ...beginner,
];

export const PLATFORM_LABELS: Record<Platform, string> = {
  instagram: "📸 Instagram",
  tiktok: "🎵 TikTok",
  twitter: "𝕏 / Twitter",
  facebook: "👍 Facebook",
  linkedin: "💼 LinkedIn",
  youtube: "▶️ YouTube",
};

export const CTA_TEXT: Record<Exclude<CTA, "none">, string> = {
  follow: "Follow for more triathlon science & training tips 🏊🚴🏃",
  "comment-pb": "Drop your PB in the comments 👇",
  save: "Save this for your next training block 📌",
  "link-bio": "Full breakdown at the link in bio 🔗",
  dm: "DM me “COACH” if you want a plan built around your life 📩",
  "tag-partner": "Tag your training partner who needs to see this 👯",
  share: "Share this with a training partner who needs it 🔁",
};

export const CTA_TEXT_TH: Record<Exclude<CTA, "none">, string> = {
  follow: "ติดตามไว้สำหรับวิทยาศาสตร์ไตรกีฬาและทิปการซ้อม 🏊🚴🏃",
  "comment-pb": "เมนต์บอก PB ของคุณหน่อย 👇",
  save: "เซฟไว้สำหรับบล็อกซ้อมถัดไป 📌",
  "link-bio": "อ่านฉบับเต็มได้ที่ลิงก์ในไบโอ 🔗",
  dm: "DM คำว่า “COACH” ถ้าอยากได้แผนซ้อมที่เข้ากับชีวิตคุณ 📩",
  "tag-partner": "แท็กเพื่อนซ้อมที่ต้องเห็นโพสต์นี้ 👯",
  share: "แชร์ให้เพื่อนซ้อมที่ต้องเห็นอันนี้ 🔁",
};

const BASE_TAGS = ["#triathlon", "#triathlete", "#triathlontraining"];

const DISCIPLINE_TAGS: Record<Discipline, string[]> = {
  swim: ["#swimbikerun", "#openwaterswimming", "#swimtraining"],
  bike: ["#cycling", "#triathlonbike", "#wattgainz", "#cyclinglife"],
  run: ["#running", "#runnersofinstagram", "#marathontraining"],
  brick: ["#bricksession", "#swimbikerun", "#triathlonlife"],
  race: ["#raceday", "#ironman", "#ironman703", "#trilife"],
  recovery: ["#recovery", "#restday", "#trainingsmart"],
  general: ["#swimbikerun", "#trilife", "#endurancetraining"],
};

const PLATFORM_TAGS: Record<Platform, string[]> = {
  instagram: ["#ironmantraining", "#triathloncoach", "#fitnessmotivation"],
  tiktok: ["#triathlontok", "#fyp", "#runningtiktok", "#cyclingtok"],
  twitter: [],
  facebook: ["#triathloncommunity", "#triathlonlife"],
  linkedin: ["#performance", "#sportscience", "#coaching"],
  youtube: ["#triathlon", "#training"],
};

export function getHashtags(
  platform: Platform,
  discipline: Discipline,
): string {
  const tags = [
    ...BASE_TAGS,
    ...DISCIPLINE_TAGS[discipline],
    ...PLATFORM_TAGS[platform],
  ];
  // de-dupe, cap count per platform norms
  const unique = Array.from(new Set(tags));
  const cap =
    platform === "instagram" ? 12 : platform === "tiktok" ? 6 : platform === "twitter" ? 2 : 5;
  return unique.slice(0, cap).join(" ");
}
