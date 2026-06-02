import { generateContent } from "./ai-client";
import { ProductAnalysis } from "@/src/types/analysis";

export async function understandProduct(
  idea: string
): Promise<ProductAnalysis> {
  const prompt = `
You are a startup product analyst.

Analyze the following startup idea:

"${idea}"

Respond with ONLY a valid JSON object.

Do not include:
- Markdown
- Explanations
- Code blocks
- Extra text

Expected format:

{
  "industry": "string",
  "audience": "string",
  "keywords": ["string"],
  "summary": "string"
}
`;

const text =
  await generateContent(prompt);

  const cleaned = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  try {
    return JSON.parse(cleaned) as ProductAnalysis;
  } catch (error) {
    console.error("Gemini Response:", text);

    throw new Error("Invalid Gemini response");
  }
}