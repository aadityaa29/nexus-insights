import { generateContent } from "./ai-client";

import { ProductAnalysis } from "@/src/types/analysis";
import { Competitor } from "@/src/types/competitor";
import { FeatureGapResult } from "@/src/types/feature-gap";

export async function analyzeCompetitors(
  analysis: ProductAnalysis,
  competitors: Competitor[]
): Promise<FeatureGapResult> {
  const prompt = `
You are a senior startup strategy consultant.

Startup:

${JSON.stringify(analysis, null, 2)}

Competitors:

${JSON.stringify(competitors, null, 2)}

Identify:

1. Startup strengths
2. Market opportunities
3. Missing features competitors have

Return ONLY JSON.

{
  "strengths": [],
  "opportunities": [],
  "gaps": [
    {
      "feature": "",
      "ownedByCompetitors": [],
      "importance": "High",
      "reason": ""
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