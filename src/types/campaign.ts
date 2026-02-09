// ============================================================
// CampaignContext Schema
// ============================================================
// This represents the full context of a marketing campaign
// that brought a user to the Festi landing page.
//
// Design principles:
// 1. Flexible: supports Meta, TikTok, Google, email, etc.
// 2. Informative: each field carries signal-extraction potential
// 3. Scalable: works for 1 campaign or 500 campaigns
// ============================================================

/**
 * Standard UTM parameters from the ad URL.
 * These are the foundation of any marketing attribution.
 */
export interface UTMParams {
  /** Traffic source: meta, tiktok, google, email, influencer, organic */
  utm_source: string;
  /** Marketing medium: cpc, social, email, referral, display */
  utm_medium: string;
  /** Campaign identifier - often the richest signal source.
   *  Convention: {event_type}_{season}_{year}_{offer_type}
   *  Example: "music_festival_summer_2026_early_bird" */
  utm_campaign: string;
  /** Ad variant identifier for A/B testing */
  utm_content?: string;
  /** Search keywords (primarily for Google Ads) */
  utm_term?: string;
}

/**
 * Information about the ad creative the user saw before clicking.
 * Tells us *what visual/emotional hook* attracted them.
 */
export interface AdCreative {
  /** Unique ID of the ad creative */
  creative_id: string;
  /** Format of the ad: video, image, carousel, story, text */
  format: "video" | "image" | "carousel" | "story" | "text";
  /** Primary emotional tone of the ad */
  tone: "exciting" | "chill" | "luxury" | "fomo" | "nostalgic" | "informative";
  /** Main hook/angle of the ad */
  hook: string;
  /** Primary CTA used in the ad */
  cta_used?: string;
}

/**
 * Target audience segment from the ad platform.
 * This is what the advertiser *intended* to target.
 */
export interface AudienceSegment {
  /** Age range targeted */
  age_range: "18-24" | "25-34" | "35-44" | "45-54" | "55+";
  /** Interests the audience was targeted by */
  interests: string[];
  /** Geographic targeting */
  location?: string;
  /** Behavioral segment from the ad platform */
  behavior?: string;
  /** Language preference */
  language?: string;
}

/**
 * Context about the specific event being promoted.
 * Festi-specific: what festival/event does this ad promote?
 */
export interface EventContext {
  /** Event name */
  event_name: string;
  /** Event type */
  event_type:
    | "music_festival"
    | "food_festival"
    | "tech_conference"
    | "art_exhibition"
    | "sports_event"
    | "cultural_festival"
    | "comedy_show"
    | "wellness_retreat";
  /** Event date (ISO string) */
  date: string;
  /** Event location */
  location: string;
  /** Venue name */
  venue?: string;
  /** Notable performers/speakers */
  lineup?: string[];
  /** Ticket price range */
  price_range?: {
    currency: string;
    min: number;
    max: number;
  };
  /** Available ticket tiers */
  ticket_tiers?: string[];
}

/**
 * The complete CampaignContext object.
 * This is what gets passed from the ad click to the landing page.
 */
export interface CampaignContext {
  /** Standard UTM tracking parameters */
  utm: UTMParams;
  /** The platform where the ad was shown */
  platform: "meta" | "tiktok" | "google" | "email" | "influencer" | "snapchat" | "youtube";
  /** Details about the ad creative */
  ad_creative: AdCreative;
  /** Target audience information */
  audience: AudienceSegment;
  /** The event being promoted */
  event: EventContext;
  /** Timestamp of the click (ISO string) */
  clicked_at: string;
  /** Device type (inferred from user agent) */
  device?: "mobile" | "desktop" | "tablet";
  /** Whether user has visited Festi before */
  is_returning_user?: boolean;
}