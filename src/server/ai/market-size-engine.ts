import { generateContent } from "./ai-client";
import { ai } from "./gemini";
import { ProductAnalysis } from "@/src/types/analysis";

import { MarketSize } from "@/src/types/market-size";

export async function estimateMarketSize(
  analysis: ProductAnalysis
): Promise<MarketSize> {
  const prompt = `
Estimate market size.

Startup:

${JSON.stringify(analysis, null, 2)}

Return ONLY JSON.

{
  "tam": "",
  "sam": "",
  "som": "",
  "explanation": ""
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