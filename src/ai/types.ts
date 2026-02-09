export interface LandingPageConfig {
  headline: string;
  subheadline: string;
  cta_text: string;
  cta_color: string;
  theme: {
    background: string;
    text: string;
    accent: string;
  };
  hero_image_keyword: string;
  tone_of_voice: string;
  social_proof: string;
  badge_text?: string;
}