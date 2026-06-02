import { generateContent } from "./ai-client";
import { ai } from "./gemini";
import { ProductAnalysis } from "@/src/types/analysis";

import {
  RevenueModelResult,
} from "@/src/types/revenue-model";

export async function generateRevenueModels(
  analysis: ProductAnalysis
): Promise<RevenueModelResult> {
  const prompt = `
Generate revenue models.

Startup:

${JSON.stringify(analysis, null, 2)}

Return ONLY JSON.

{
  "models": [
    {
      "name": "",
      "description": ""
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

  return JSON.parse(
    text.replace(/```json|```/g, "").trim()
  );
}