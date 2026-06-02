import { GoogleGenAI } from "@google/genai";
import { validateEnv } from "../utils/env";

validateEnv();

export const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});