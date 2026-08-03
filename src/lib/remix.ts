import type { GeneratorInput } from "../data/types";

/**
 * AI Remix — optional hybrid feature.
 *
 * Set VITE_ANTHROPIC_API_KEY (or wire to your own proxy) to enable.
 * Without a key, the app gracefully falls back to curated templates only.
 */
export async function remixCaption(
  caption: string,
  input: GeneratorInput,
  apiKey?: string,
): Promise<string> {
  const key = apiKey || import.meta.env.VITE_ANTHROPIC_API_KEY;
  if (!key) {
    throw new Error(
      "No API key configured. Add VITE_ANTHROPIC_API_KEY to a .env file to enable AI Remix.",
    );
  }

  const languageInstruction =
    input.language === "th"
      ? "Write the rewritten caption ENTIRELY in Thai (keep hashtags in English)."
      : input.language === "bilingual"
        ? "Keep the bilingual structure: Thai version first, then the English version, separated by a line containing '➖ English ➖'."
        : "Write the rewritten caption in English.";

  const prompt = `You are a viral social media copywriter specializing in triathlon content.

Rewrite the caption below to be fresh, punchy and scroll-stopping for ${input.platform} (${input.media}).
Tone: ${input.tone}. Keep ALL factual claims accurate — do not invent stats or change numbers.
Keep the call-to-action intent. Keep hashtags if present.
${languageInstruction}
${input.context ? `Personalize around this context: ${input.context}` : ""}

Caption to rewrite:
"""
${caption}
"""

Return ONLY the rewritten caption, no commentary.`;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 800,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`AI remix failed (${res.status}): ${err}`);
  }

  const data = await res.json();
  return data.content?.[0]?.text?.trim() ?? caption;
}
