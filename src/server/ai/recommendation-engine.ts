import { generateContent } from "./ai-client";
import { ProductAnalysis } from "@/src/types/analysis";
import { Competitor } from "@/src/types/competitor";
import { RecommendationResult } from "@/src/types/recommendation";

export async function generateRecommendations(
  analysis: ProductAnalysis,
  competitors: Competitor[]
) {
  const prompt = `
You are a startup strategy consultant.

Startup:

${JSON.stringify(analysis, null, 2)}

Competitors:

${JSON.stringify(competitors, null, 2)}

Generate 5 actionable product recommendations.

Return ONLY valid JSON.

{
  "recommendations": [
    {
      "title": "",
      "reason": "",
      "priority": "High"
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

  return JSON.parse(cleaned) as RecommendationResult;
}