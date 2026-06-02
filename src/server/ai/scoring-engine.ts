import { generateContent } from "./ai-client";
import { ai } from "./gemini";
import { ProductAnalysis } from "@/src/types/analysis";
import { Competitor } from "@/src/types/competitor";

import { ScoringResult } from "@/src/types/scoring";

export async function generateScores(
  analysis: ProductAnalysis,
  competitors: Competitor[]
): Promise<ScoringResult> {
  const prompt = `
You are an expert startup advisor.

Startup:

${JSON.stringify(analysis, null, 2)}

Competitors:

${JSON.stringify(competitors, null, 2)}

Evaluate the startup.

Return ONLY JSON.

{
  "scores": {
    "marketOpportunity": 0,
    "competitionRisk": 0,
    "revenuePotential": 0,
    "executionDifficulty": 0,
    "investmentReadiness": 0,
    "overallScore": 0
  },

  "biggestThreat": {
    "title": "",
    "description": ""
  },

  "buildNext": [
    {
      "title": "",
      "reason": ""
    }
  ],

  "todaysActions": [
    {
      "title": "",
      "reason": ""
    }
  ]
}
`;

  const response =
    await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

  const text = response.text ?? "";

  const cleaned = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(cleaned);
}