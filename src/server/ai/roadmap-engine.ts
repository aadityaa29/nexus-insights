import { generateContent } from "./ai-client";
import { ai } from "./gemini";
import { ProductAnalysis } from "@/src/types/analysis";

import { Roadmap } from "@/src/types/roadmap";

export async function generateRoadmap(
  analysis: ProductAnalysis
): Promise<Roadmap> {
  const prompt = `
Create a founder roadmap.

Startup:

${JSON.stringify(analysis, null, 2)}

Return ONLY JSON.

{
  "month1": {
    "title": "",
    "tasks": []
  },
  "month2": {
    "title": "",
    "tasks": []
  },
  "month3": {
    "title": "",
    "tasks": []
  }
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