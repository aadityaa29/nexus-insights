import { generateContent } from "./ai-client";

import { ProductAnalysis } from "@/src/types/analysis";

import {
  Competitor,
  CompetitorDiscoveryResult,
} from "@/src/types/competitor";

export async function discoverCompetitors(
  analysis: ProductAnalysis
): Promise<Competitor[]> {
  const prompt = `
You are a startup market research analyst.

Startup Analysis:

${JSON.stringify(analysis, null, 2)}

Find the 5 most relevant REAL competitors.

For each competitor provide:

- name
- website
- description
- targetAudience
- pricing
- strengths
- weaknesses
- features

Return ONLY valid JSON.

{
  "competitors": [
    {
      "name": "",
      "website": "",
      "description": "",
      "targetAudience": "",
      "pricing": "",
      "strengths": [],
      "weaknesses": [],
      "features": []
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

  try {
    const result =
      JSON.parse(cleaned) as CompetitorDiscoveryResult;

    return result.competitors;
  } catch {
    console.error(
      "Competitor Discovery Error:",
      text
    );

    throw new Error(
      "Failed to discover competitors"
    );
  }
}