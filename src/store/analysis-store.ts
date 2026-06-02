import { create } from "zustand";

import { ProductAnalysis } from "@/src/types/analysis";
import { Competitor } from "@/src/types/competitor";
import { Recommendation } from "@/src/types/recommendation";
import { FeatureGapResult } from "@/src/types/feature-gap";
import { Lead } from "@/src/types/lead";
import { DecisionMaker } from "@/src/types/decision-maker";
import { ScoringResult } from "@/src/types/scoring";
import { FeatureComparisonResult } from "@/src/types/feature-comparison";
import { SWOTAnalysis } from "@/src/types/swot";
import { RevenueModelResult } from "@/src/types/revenue-model";
import { MarketSize } from "@/src/types/market-size";
import { Roadmap } from "@/src/types/roadmap";

export interface AnalyzeResult {
  analysis: ProductAnalysis;
  competitors: Competitor[];

  recommendations: Recommendation[];

  competitorAnalysis: FeatureGapResult;

  leads: Lead[];

  featureComparison: FeatureComparisonResult;

  scoring: ScoringResult;

  decisionMakers: DecisionMaker[];

  swot: SWOTAnalysis;

  roadmap: Roadmap;

  revenueModels: RevenueModelResult;

  marketSize: MarketSize;
}

interface AnalysisStore {
  result: AnalyzeResult | null;

  setResult: (
    result: AnalyzeResult
  ) => void;

  clearResult: () => void;
}

export const useAnalysisStore =
  create<AnalysisStore>((set) => ({
    result: null,

    setResult: (result) =>
      set({
        result,
      }),

    clearResult: () =>
      set({
        result: null,
      }),
  }));