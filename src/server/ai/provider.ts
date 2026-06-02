import { groq } from "./groq";
import { ai as gemini } from "./gemini";

export async function generateText(
  prompt: string
) {
  try {
    const response =
      await gemini.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

    return response.text ?? "";
  } catch (error) {
    console.log(
      "Gemini failed, using Groq..."
    );

    const completion =
      await groq.chat.completions.create({
        model:
          "llama-3.3-70b-versatile",

        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],

        temperature: 0.3,
      });

    return (
      completion.choices[0]
        ?.message?.content ?? ""
    );
  }
}