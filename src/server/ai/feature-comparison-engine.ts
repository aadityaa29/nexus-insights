import { generateContent } from "./ai-client";

import { ProductAnalysis } from "@/src/types/analysis";
import { Competitor } from "@/src/types/competitor";

import {
  FeatureComparisonResult,
} from "@/src/types/feature-comparison";

export async function generateFeatureComparison(
  analysis: ProductAnalysis,
  competitors: Competitor[]
): Promise<FeatureComparisonResult> {
  const prompt = `
You are a startup product strategist.

Our Startup:

${JSON.stringify(analysis, null, 2)}

Competitors:

${JSON.stringify(competitors, null, 2)}

Generate a feature comparison matrix.

Assume our startup currently has:

${analysis.keywords.join(", ")}

Return ONLY JSON.

{
  "comparison": [
    {
      "feature": "",
      "ourProduct": true,
      "competitors": [
        {
          "competitor": "",
          "hasFeature": true
        }
      ]
    }
  ]
}
`;

const text =
  await generateContent(prompt);

  const cleaned = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(cleaned);
}