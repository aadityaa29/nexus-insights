export interface FeatureGap {
  feature: string;
  ownedByCompetitors: string[];
  importance: "High" | "Medium" | "Low";
  reason: string;
}

export interface FeatureGapResult {
  strengths: string[];
  opportunities: string[];
  gaps: FeatureGap[];
}