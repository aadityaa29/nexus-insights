import { generateContent } from "./ai-client";

import { ProductAnalysis } from "@/src/types/analysis";
import { Competitor } from "@/src/types/competitor";
import {
  Lead,
  LeadGenerationResult,
} from "@/src/types/lead";

export async function generateLeads(
  analysis: ProductAnalysis,
  competitors: Competitor[]
): Promise<Lead[]> {
  const prompt = `
You are a B2B growth strategist.

Startup:

${JSON.stringify(analysis, null, 2)}

Competitors:

${JSON.stringify(competitors, null, 2)}

Generate 5 potential leads.

Each lead should include:

- name
- website
- category
- reason
- outreachMessage

Return ONLY valid JSON.

{
  "leads": [
    {
      "name": "",
      "website": "",
      "category": "",
      "reason": "",
      "outreachMessage": ""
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
      JSON.parse(cleaned) as LeadGenerationResult;

    return result.leads;
  } catch {
    console.error("Lead Response:", text);

    throw new Error(
      "Failed to generate leads"
    );
  }
}