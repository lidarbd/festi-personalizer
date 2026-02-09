export interface CampaignSignals {
  /** User is looking for deals/discounts */
  is_price_sensitive: boolean;
  /** How urgent the messaging should be */
  urgency_level: "low" | "medium" | "high";
  /** The overall vibe to match */
  audience_vibe: "energetic" | "chill" | "professional" | "cultural";
  /** Age bucket for tone calibration */
  audience_age_group: "young" | "adult" | "mature";
  /** How close they are to purchasing */
  intent_level: "browsing" | "considering" | "ready_to_buy";
  /** What content to emphasize */
  content_preference: "lineup" | "experience" | "value" | "information";
  /** UI language */
  language: string;
  /** Optimize for mobile */
  is_mobile: boolean;
  /** Returning visitor */
  is_returning_user: boolean;
}