export interface FeatureComparisonRow {
  feature: string;

  ourProduct: boolean;

  competitors: {
    competitor: string;
    hasFeature: boolean;
  }[];
}

export interface FeatureComparisonResult {
  comparison: FeatureComparisonRow[];
}