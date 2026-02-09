# 🎪 Festi Personalizer

A Proof of Concept that takes raw marketing campaign data, extracts intelligent "signals," and uses an LLM to generate a personalized landing page configuration.

## Architecture

### Overview
```
CampaignContext JSON → Signal Extractor → Prompt Builder → OpenAI → React UI
```

### CampaignContext Design

The `CampaignContext` is a flexible JSON schema representing everything we know about an ad click. It's built from 5 composable parts:

| Module | Purpose | Signal Value |
|---|---|---|
| `UTMParams` | Standard tracking params (source, medium, campaign, content, term) | Campaign name encodes offer type, season, event — rich for parsing |
| `AdCreative` | Format, tone, hook, CTA of the ad the user saw | Reveals what emotional hook attracted them (FOMO? luxury? info?) |
| `AudienceSegment` | Age, interests, location, behavior, language | Who the user is and what matters to them |
| `EventContext` | Event name, type, date, venue, lineup, pricing, tiers | What we're selling — drives content emphasis |
| Root fields | Platform, device, timestamp, returning user | Contextual signals (mobile optimization, familiarity) |

**Why this structure?** Each section maps to a different marketing concern. This means adding a new platform or event type doesn't require restructuring — just new values within existing fields. The schema works for 1 campaign or 500.

## Logic: Signal Extraction

Signals are derived from campaign data using rule-based logic. Each signal answers a specific question about the user:

| Signal | Question | How It's Inferred |
|---|---|---|
| `is_price_sensitive` | Are they looking for deals? | Keywords in campaign name ("early_bird", "discount") or CTA ("grab", "save") |
| `urgency_level` | How urgently should we push? | Ad tone (fomo = +2) + days until event (<14 = +2) + urgency words in hook |
| `audience_vibe` | What's the emotional tone? | Event type → base vibe, then ad tone can override (e.g., chill music festival) |
| `audience_age_group` | Young / adult / mature? | Direct mapping from age_range |
| `intent_level` | Browsing, considering, or ready to buy? | Platform + medium (Google CPC = high), returning user = medium, social = low |
| `content_preference` | What to emphasize? | Ad content keywords ("lineup", "vibe") → fallback to event type defaults |
| `language` | Hebrew or English? | From audience.language |
| `is_mobile` | Optimize for mobile? | From device field |
| `is_returning_user` | Show "welcome back"? | Direct from data |

**Why these signals?** They map directly to landing page decisions: tone, urgency, content hierarchy, CTA aggressiveness, language, and layout. Every signal changes something visible in the UI.

**Scalability:** The rules are generic — they work on keywords, enums, and dates rather than hard-coded campaign IDs. A new campaign with `utm_campaign: "yoga_retreat_winter_2027_free_trial"` would automatically get `is_price_sensitive: true` and `audience_vibe: "chill"` without any code changes.

## Prompt Design

### The Prompt

The prompt is built dynamically from signals + event data. Here's the structure:
```
You are a marketing AI that generates personalized landing page configurations.

## User Signals
- Price sensitive: true
- Urgency level: high
- Audience vibe: energetic
- Age group: young
- Intent level: considering
- Content preference: value
- Language: he
- Mobile user: true
- Returning user: false

## Event Details
- Name: Neon Nights Festival 2026
- Type: music_festival
- Date: 2026-07-15
- Location: Park HaYarkon, Tel Aviv
- Lineup: DJ Snake, Noga Erez, Infected Mushroom
- Price range: ILS 199–599
- Ticket tiers: Early Bird, Regular, VIP

## Instructions
- Write in Hebrew
- Match tone to "energetic" vibe
- Emphasize value (price sensitive user)
- Create FOMO (high urgency)
- CTA = medium aggressiveness (considering intent)

## Required JSON Output
{ headline, subheadline, cta_text, cta_color, theme, hero_image_keyword, ... }
```

### Expected Output Schema
```json
{
  "headline": "string — main hero headline",
  "subheadline": "string — supporting text",
  "cta_text": "string — CTA button text",
  "cta_color": "#hex — button color",
  "theme": {
    "background": "#hex",
    "text": "#hex",
    "accent": "#hex"
  },
  "hero_image_keyword": "string — for image search",
  "tone_of_voice": "string — one word tone",
  "social_proof": "string — social proof message",
  "badge_text": "string — optional badge (e.g. Early Bird)"
}
```

### Why This Approach?

1. **Structured output** — The LLM returns JSON that maps directly to React component props. No parsing guesswork.
2. **Signal-driven instructions** — Each signal translates to a specific instruction (price sensitive → "emphasize deals"). The LLM doesn't interpret raw UTM params.
3. **Language control** — The prompt explicitly tells the LLM which language to write in based on the extracted signal.
4. **Scalable** — Adding a new UI component means adding one field to the schema and one line in the prompt.

## Quick Start

### Prerequisites
- Node.js 18+
- OpenAI API key

### Setup
```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/festi-personalizer.git
cd festi-personalizer

# Install dependencies
npm install

# Create .env file with your OpenAI API key
echo "VITE_OPENAI_API_KEY=sk-your-key-here" > .env

# Run the app
npm run dev
```

Open `http://localhost:5173` in your browser.

### Usage

1. The app loads with a sample TikTok campaign JSON
2. Edit the JSON or paste a different campaign context
3. Click **"Generate Personalization"**
4. See the landing page preview update with personalized content

### Sample Campaigns

Three example campaigns are included in `src/data/campaignExamples.ts`:

- **TikTok Music Festival** — Young audience, FOMO, early bird pricing
- **Google Tech Conference** — Professional, high intent, information-seeking
- **Meta Food Festival** — Lifestyle, chill vibe, experience-focused

## Tech Stack

- **React + TypeScript** — UI and type safety
- **Vite** — Build tool
- **Tailwind CSS** — Styling
- **OpenAI GPT-4o-mini** — Landing page generation