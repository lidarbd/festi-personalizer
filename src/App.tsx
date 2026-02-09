import { useState } from "react";
import type { CampaignContext } from "./types/campaign";
import { extractSignals } from "./signals/extractSignals";
import { generateLandingConfig } from "./ai/generateLanding";
import type { LandingPageConfig } from "./ai/types";
import { tiktokMusicFestival } from "./data/campaignExamples";
import { ThemeWrapper } from "./components/ThemeWrapper";
import { Headline } from "./components/Headline";
import { CallToAction } from "./components/CallToAction";
import { SocialProof } from "./components/SocialProof";
import { HeroImage } from "./components/HeroImage";

const DEFAULT_JSON = JSON.stringify(tiktokMusicFestival, null, 2);

function App() {
  const [jsonInput, setJsonInput] = useState(DEFAULT_JSON);
  const [config, setConfig] = useState<LandingPageConfig | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate() {
    setError(null);
    setLoading(true);
    try {
      const campaign: CampaignContext = JSON.parse(jsonInput);
      const signals = extractSignals(campaign);
      console.log("Extracted signals:", signals);
      const result = await generateLandingConfig(signals, campaign.event);
      console.log("LLM response:", result);
      setConfig(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white p-8">
      <h1 className="text-3xl font-bold mb-2">🎪 Festi Personalizer</h1>
      <p className="text-gray-400 mb-6">
        Paste campaign JSON → Extract signals → Generate personalized landing page
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Input */}
        <div>
          <label className="block text-sm text-gray-400 mb-2">Campaign Context JSON</label>
          <textarea
            className="w-full h-96 bg-gray-900 border border-gray-700 rounded-lg p-4 
                       text-sm font-mono text-gray-200 focus:outline-none focus:border-blue-500"
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
          />
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="mt-4 w-full py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 
                       rounded-lg font-semibold text-lg transition-colors cursor-pointer"
          >
            {loading ? "⏳ Generating..." : "🚀 Generate Personalization"}
          </button>
          {error && (
            <p className="mt-3 text-red-400 text-sm">❌ {error}</p>
          )}
        </div>

        {/* Right: Preview */}
        <div>
          <label className="block text-sm text-gray-400 mb-2">Personalization Preview</label>
          {config ? (
            <ThemeWrapper
              background={config.theme.background}
              text={config.theme.text}
            >
              <HeroImage keyword={config.hero_image_keyword} />
              <Headline
                headline={config.headline}
                subheadline={config.subheadline}
                accent={config.theme.accent}
              />
              <CallToAction text={config.cta_text} color={config.cta_color} />
              <SocialProof
                message={config.social_proof}
                badge={config.badge_text}
                accent={config.theme.accent}
              />
            </ThemeWrapper>
          ) : (
            <div className="min-h-[400px] rounded-2xl bg-gray-900 border border-gray-700 
                            flex items-center justify-center text-gray-500">
              Click "Generate Personalization" to see the preview
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;