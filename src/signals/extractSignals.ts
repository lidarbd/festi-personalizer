import type { CampaignContext } from "../types/campaign";
import type { CampaignSignals } from "./types";

// ============================================================
// Signal Extraction Logic
// ============================================================
// Each helper function derives a signal from the raw campaign data.
// Rules are generic — they work for any CampaignContext, not just
// our 3 examples.
// ============================================================

const PRICE_KEYWORDS = [
  "early_bird", "discount", "sale", "free", "cheap",
  "deal", "offer", "promo", "budget", "save",
];

function extractPriceSensitivity(ctx: CampaignContext): boolean {
  const campaign = ctx.utm.utm_campaign.toLowerCase();
  const hook = ctx.ad_creative.hook.toLowerCase();
  const hasPriceKeyword = PRICE_KEYWORDS.some(
    (kw) => campaign.includes(kw) || hook.includes(kw)
  );
  const ctaMentionsPrice = (ctx.ad_creative.cta_used || "")
    .toLowerCase()
    .match(/grab|get|claim|save/) !== null;
  return hasPriceKeyword || ctaMentionsPrice;
}

function extractUrgencyLevel(ctx: CampaignContext): "low" | "medium" | "high" {
  let score = 0;

  // Tone-based urgency
  if (ctx.ad_creative.tone === "fomo") score += 2;
  if (ctx.ad_creative.tone === "exciting") score += 1;

  // Time-based urgency: how far is the event?
  const now = new Date(ctx.clicked_at);
  const eventDate = new Date(ctx.event.date);
  const daysUntil = Math.floor(
    (eventDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
  );
  if (daysUntil <= 14) score += 2;
  else if (daysUntil <= 30) score += 1;

  // Hook urgency words
  const hook = ctx.ad_creative.hook.toLowerCase();
  const urgencyWords = ["ends", "last chance", "limited", "hurry", "now", "today only"];
  if (urgencyWords.some((w) => hook.includes(w))) score += 1;

  if (score >= 3) return "high";
  if (score >= 1) return "medium";
  return "low";
}

function extractAudienceVibe(
  ctx: CampaignContext
): "energetic" | "chill" | "professional" | "cultural" {
  // Event type is a strong indicator
  const vibeByEventType: Record<string, "energetic" | "chill" | "professional" | "cultural"> = {
    music_festival: "energetic",
    sports_event: "energetic",
    comedy_show: "energetic",
    food_festival: "chill",
    wellness_retreat: "chill",
    tech_conference: "professional",
    art_exhibition: "cultural",
    cultural_festival: "cultural",
  };

  const baseVibe = vibeByEventType[ctx.event.event_type] || "chill";

  // Ad tone can override: a "chill" music festival ad → chill
  if (ctx.ad_creative.tone === "chill" && baseVibe === "energetic") return "chill";
  if (ctx.ad_creative.tone === "luxury") return "chill";

  return baseVibe;
}

function extractAgeGroup(ctx: CampaignContext): "young" | "adult" | "mature" {
  switch (ctx.audience.age_range) {
    case "18-24":
      return "young";
    case "25-34":
    case "35-44":
      return "adult";
    case "45-54":
    case "55+":
      return "mature";
    default:
      return "adult";
  }
}

function extractIntentLevel(
  ctx: CampaignContext
): "browsing" | "considering" | "ready_to_buy" {
  // Google CPC = high intent (user actively searched)
  if (ctx.platform === "google" && ctx.utm.utm_medium === "cpc") return "ready_to_buy";

  // Returning users have higher intent
  if (ctx.is_returning_user) return "considering";

  // Email campaigns = user already opted in
  if (ctx.platform === "email") return "considering";

  // Social ads = mostly browsing
  if (ctx.utm.utm_medium === "social") {
    // Unless the CTA is aggressive
    const cta = (ctx.ad_creative.cta_used || "").toLowerCase();
    if (cta.match(/buy|book|register|grab|get tickets/)) return "considering";
    return "browsing";
  }

  return "browsing";
}

function extractContentPreference(ctx: CampaignContext): "lineup" | "experience" | "value" | "information" {
  const campaign = ctx.utm.utm_campaign.toLowerCase();
  const content = (ctx.utm.utm_content || "").toLowerCase();
  const hook = ctx.ad_creative.hook.toLowerCase();

  // Check ad content/hook for clues
  if (content.includes("lineup") || content.includes("speaker") || hook.includes("leader"))
    return "lineup";
  if (campaign.includes("vibe") || campaign.includes("experience") || hook.includes("weekend"))
    return "experience";
  if (campaign.includes("early_bird") || campaign.includes("discount"))
    return "value";
  if (ctx.ad_creative.tone === "informative" || ctx.platform === "google")
    return "information";

  // Default by event type
  const prefByEvent: Record<string, "lineup" | "experience" | "value" | "information"> = {
    music_festival: "lineup",
    tech_conference: "information",
    food_festival: "experience",
    art_exhibition: "experience",
    wellness_retreat: "experience",
    sports_event: "lineup",
    comedy_show: "lineup",
    cultural_festival: "experience",
  };

  return prefByEvent[ctx.event.event_type] || "experience";
}

// ============================================================
// Main extraction function
// ============================================================

export function extractSignals(ctx: CampaignContext): CampaignSignals {
  return {
    is_price_sensitive: extractPriceSensitivity(ctx),
    urgency_level: extractUrgencyLevel(ctx),
    audience_vibe: extractAudienceVibe(ctx),
    audience_age_group: extractAgeGroup(ctx),
    intent_level: extractIntentLevel(ctx),
    content_preference: extractContentPreference(ctx),
    language: ctx.audience.language || "en",
    is_mobile: ctx.device === "mobile",
    is_returning_user: ctx.is_returning_user || false,
  };
}