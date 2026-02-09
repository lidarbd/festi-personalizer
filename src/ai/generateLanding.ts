import OpenAI from "openai";
import type { CampaignSignals } from "../signals/types";
import type { EventContext } from "../types/campaign";
import type { LandingPageConfig } from "./types";
import { buildPrompt } from "./buildPrompt";

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true,
});

export async function generateLandingConfig(
  signals: CampaignSignals,
  event: EventContext
): Promise<LandingPageConfig> {
  const prompt = buildPrompt(signals, event);

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7,
  });

  const content = response.choices[0].message.content || "";

  // Clean potential markdown wrapping
  const cleaned = content.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();

  return JSON.parse(cleaned) as LandingPageConfig;
}