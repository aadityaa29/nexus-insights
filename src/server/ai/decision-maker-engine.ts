import { generateContent } from "./ai-client";
import { ai } from "./gemini";
import { Lead } from "@/src/types/lead";

import {
  DecisionMaker,
  DecisionMakerResult,
} from "@/src/types/decision-maker";

export async function generateDecisionMakers(
  leads: Lead[]
): Promise<DecisionMaker[]> {
  const prompt = `
You are a startup sales strategist.

Leads:

${JSON.stringify(leads, null, 2)}

For each lead identify:

- Best decision maker role
- Why that person matters
- Suggested outreach message

Return ONLY JSON.

{
  "decisionMakers": [
    {
      "company": "",
      "role": "",
      "reason": "",
      "outreachMessage": ""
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

  const result =
    JSON.parse(cleaned) as DecisionMakerResult;

  return result.decisionMakers;
}