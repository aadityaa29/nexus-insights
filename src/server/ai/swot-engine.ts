import { generateContent } from "./ai-client";
import { ai } from "./gemini";
import { ProductAnalysis } from "@/src/types/analysis";
import { Competitor } from "@/src/types/competitor";
import { SWOTAnalysis } from "@/src/types/swot";

export async function generateSWOT(
  analysis: ProductAnalysis,
  competitors: Competitor[]
): Promise<SWOTAnalysis> {
  const prompt = `
Analyze this startup.

Startup:

${JSON.stringify(analysis, null, 2)}

Competitors:

${JSON.stringify(competitors, null, 2)}

Generate SWOT analysis.

Return ONLY JSON.

{
  "strengths": [],
  "weaknesses": [],
  "opportunities": [],
  "threats": []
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