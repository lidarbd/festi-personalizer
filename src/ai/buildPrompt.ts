import type { CampaignSignals } from "../signals/types";
import type { EventContext } from "../types/campaign";

export function buildPrompt(signals: CampaignSignals, event: EventContext): string {
  return `You are a marketing AI that generates personalized landing page configurations for event websites.

Given the following user signals and event details, generate a JSON configuration for a landing page.

## User Signals
- Price sensitive: ${signals.is_price_sensitive}
- Urgency level: ${signals.urgency_level}
- Audience vibe: ${signals.audience_vibe}
- Age group: ${signals.audience_age_group}
- Intent level: ${signals.intent_level}
- Content preference: ${signals.content_preference}
- Language: ${signals.language}
- Mobile user: ${signals.is_mobile}
- Returning user: ${signals.is_returning_user}

## Event Details
- Name: ${event.event_name}
- Type: ${event.event_type}
- Date: ${event.date}
- Location: ${event.location}
- Venue: ${event.venue || "N/A"}
- Lineup: ${event.lineup?.join(", ") || "N/A"}
- Price range: ${event.price_range ? `${event.price_range.currency} ${event.price_range.min}–${event.price_range.max}` : "N/A"}
- Ticket tiers: ${event.ticket_tiers?.join(", ") || "N/A"}

## Instructions
- Write all user-facing text in ${signals.language === "he" ? "Hebrew" : "English"}.
- Match the tone to the audience vibe: ${signals.audience_vibe}.
- If price sensitive, emphasize value and deals in headline/CTA.
- If urgency is high, create FOMO in the messaging.
- If returning user, acknowledge familiarity (e.g., "Welcome back").
- Content preference is "${signals.content_preference}" — emphasize that in the subheadline.
- CTA should match intent level: browsing → soft CTA ("Learn More"), considering → medium ("Save My Spot"), ready_to_buy → strong ("Buy Tickets Now").

## Required JSON Output
Return ONLY valid JSON with this exact structure, no markdown:
{
  "headline": "string — main hero headline",
  "subheadline": "string — supporting text under headline",
  "cta_text": "string — call to action button text",
  "cta_color": "string — hex color for CTA button",
  "theme": {
    "background": "string — hex background color",
    "text": "string — hex text color",
    "accent": "string — hex accent color"
  },
  "hero_image_keyword": "string — keyword for hero image search (e.g. 'concert crowd')",
  "tone_of_voice": "string — one word describing the tone",
  "social_proof": "string — a social proof message",
  "badge_text": "string — optional badge/tag text (e.g. 'Early Bird', 'Most Popular')"
}`;
}