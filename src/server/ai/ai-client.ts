import OpenAI from "openai";
import { ai } from "./gemini";

const groq = new OpenAI({
  apiKey: process.env.GROQ_API_KEY!,
  baseURL: "https://api.groq.com/openai/v1",
});

export async function generateContent(
  prompt: string
): Promise<string> {
  try {
    const response =
      await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

    return response.text ?? "";
  } catch (error) {
    console.log(
      "[AI] Gemini failed, using Groq"
    );

    const completion =
      await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.3,
      });
      
    return (
      completion.choices[0]?.message?.content ?? ""
    );
  }
}