import { ProductAnalysis } from "./analysis";

export interface AnalyzeRequest {
  idea: string;
}

export interface AnalyzeResponse {
  success: boolean;
  data?: ProductAnalysis;
  error?: string;
}