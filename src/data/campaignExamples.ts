import type { CampaignContext } from "../types/campaign";

// ============================================================
// Example 1: TikTok → Young audience → Music Festival → FOMO
// ============================================================
// Scenario: A Gen-Z user on TikTok sees a high-energy video ad
// for a summer music festival with an early bird discount.
// Signals we expect: price_sensitive, young_audience, high_energy, urgency
// ============================================================
export const tiktokMusicFestival: CampaignContext = {
  utm: {
    utm_source: "tiktok",
    utm_medium: "social",
    utm_campaign: "music_festival_summer_2026_early_bird",
    utm_content: "video_lineup_reveal_v2",
  },
  platform: "tiktok",
  ad_creative: {
    creative_id: "ttk_cr_2026_0451",
    format: "video",
    tone: "fomo",
    hook: "Your squad needs to be here 🔥 Early bird ends Friday",
    cta_used: "Grab Tickets",
  },
  audience: {
    age_range: "18-24",
    interests: ["electronic music", "festivals", "nightlife"],
    location: "Tel Aviv, Israel",
    behavior: "engaged_with_festival_content",
    language: "he",
  },
  event: {
    event_name: "Neon Nights Festival 2026",
    event_type: "music_festival",
    date: "2026-07-15T18:00:00Z",
    location: "Park HaYarkon, Tel Aviv",
    venue: "Park HaYarkon Main Stage",
    lineup: ["DJ Snake", "Noga Erez", "Infected Mushroom"],
    price_range: { currency: "ILS", min: 199, max: 599 },
    ticket_tiers: ["Early Bird", "Regular", "VIP"],
  },
  clicked_at: "2026-05-10T14:32:00Z",
  device: "mobile",
  is_returning_user: false,
};

// ============================================================
// Example 2: Google Search → Intent-driven → Tech Conference
// ============================================================
// Scenario: A professional searches Google for "AI conference Israel 2026"
// and clicks a search ad. They have high intent and are information-seeking.
// Signals we expect: high_intent, professional, info_seeking, not_price_sensitive
// ============================================================
export const googleTechConference: CampaignContext = {
  utm: {
    utm_source: "google",
    utm_medium: "cpc",
    utm_campaign: "tech_conference_q3_2026_search",
    utm_content: "ad_speakers_highlight",
    utm_term: "AI conference Israel 2026",
  },
  platform: "google",
  ad_creative: {
    creative_id: "ggl_cr_2026_0892",
    format: "text",
    tone: "informative",
    hook: "300+ AI Leaders. 2 Days. Tel Aviv. Register Now.",
    cta_used: "Register Today",
  },
  audience: {
    age_range: "25-34",
    interests: ["artificial intelligence", "tech industry", "startups"],
    location: "Israel",
    behavior: "tech_professional",
    language: "en",
  },
  event: {
    event_name: "FutureTech Summit 2026",
    event_type: "tech_conference",
    date: "2026-09-20T09:00:00Z",
    location: "Expo Tel Aviv",
    venue: "Pavilion 2",
    lineup: ["Dario Amodei", "Yann LeCun", "Merav Bahat"],
    price_range: { currency: "USD", min: 299, max: 1499 },
    ticket_tiers: ["Standard", "Premium", "Enterprise"],
  },
  clicked_at: "2026-06-15T10:15:00Z",
  device: "desktop",
  is_returning_user: true,
};

// ============================================================
// Example 3: Meta/Instagram → Lifestyle audience → Food Festival → Chill vibe
// ============================================================
// Scenario: A 30-something sees a beautiful carousel ad on Instagram
// for a weekend food & wine festival. The vibe is relaxed and premium.
// Signals we expect: lifestyle_oriented, premium, relaxed_vibe, social_experience
// ============================================================
export const metaFoodFestival: CampaignContext = {
  utm: {
    utm_source: "meta",
    utm_medium: "social",
    utm_campaign: "food_festival_autumn_2026_weekend_vibes",
    utm_content: "carousel_food_wine_v1",
  },
  platform: "meta",
  ad_creative: {
    creative_id: "meta_cr_2026_1203",
    format: "carousel",
    tone: "chill",
    hook: "A weekend of flavors, wines, and good company 🍷",
    cta_used: "Learn More",
  },
  audience: {
    age_range: "25-34",
    interests: ["food & dining", "wine", "weekend activities", "couples"],
    location: "Central Israel",
    behavior: "frequent_restaurant_goer",
    language: "he",
  },
  event: {
    event_name: "Taste of the Valley 2026",
    event_type: "food_festival",
    date: "2026-10-25T11:00:00Z",
    location: "Ramat HaGolan",
    venue: "Golan Heights Winery Grounds",
    lineup: ["Chef Eyal Shani", "Chef Merav Barzilay"],
    price_range: { currency: "ILS", min: 150, max: 450 },
    ticket_tiers: ["General", "Tasting Pass", "VIP Chef's Table"],
  },
  clicked_at: "2026-09-01T19:45:00Z",
  device: "mobile",
  is_returning_user: false,
};

// ============================================================
// All examples for easy access
// ============================================================
export const campaignExamples = {
  tiktokMusicFestival,
  googleTechConference,
  metaFoodFestival,
};

export type CampaignExampleKey = keyof typeof campaignExamples;