export interface Recommendation {
  title: string;
  reason: string;
  priority: "High" | "Medium" | "Low";
}

export interface RecommendationResult {
  recommendations: Recommendation[];
}