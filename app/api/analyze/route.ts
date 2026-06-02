import { NextRequest, NextResponse } from "next/server";

import { understandProduct } from "@/src/server/ai/product-understanding";
import { discoverCompetitors } from "@/src/server/ai/competitor-discovery";

import { generateRecommendations } from "@/src/server/ai/recommendation-engine";
import { analyzeCompetitors } from "@/src/server/ai/competitor-analysis";
import { generateLeads } from "@/src/server/ai/lead-generator";
import { generateFeatureComparison } from "@/src/server/ai/feature-comparison-engine";
import { generateScores } from "@/src/server/ai/scoring-engine";
import { generateDecisionMakers } from "@/src/server/ai/decision-maker-engine";
import { generateSWOT } from "@/src/server/ai/swot-engine";
import { generateRoadmap } from "@/src/server/ai/roadmap-engine";
import { generateRevenueModels } from "@/src/server/ai/revenue-model-engine";
import { estimateMarketSize } from "@/src/server/ai/market-size-engine";

import { FeatureGapResult } from "@/src/types/feature-gap";
import { RecommendationResult } from "@/src/types/recommendation";
import { FeatureComparisonResult } from "@/src/types/feature-comparison";
import { ScoringResult } from "@/src/types/scoring";
import { SWOTAnalysis } from "@/src/types/swot";
import { Roadmap } from "@/src/types/roadmap";
import { RevenueModelResult } from "@/src/types/revenue-model";
import { MarketSize } from "@/src/types/market-size";
import { Lead } from "@/src/types/lead";
import { DecisionMaker } from "@/src/types/decision-maker";

const TIMEOUT_MS = 25000;

async function withTimeout<T>(
  promise: Promise<T>,
  label: string
): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(
        () =>
          reject(
            new Error(`${label} timed out`)
          ),
        TIMEOUT_MS
      )
    ),
  ]);
}

export async function POST(
  req: NextRequest
) {
  const start = Date.now();

  try {
    const body = await req.json();

    if (
      !body?.idea ||
      typeof body.idea !== "string" ||
      !body.idea.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Startup idea is required",
        },
        {
          status: 400,
        }
      );
    }

    const idea = body.idea.trim();

    console.log(
      "[NEXUS] Starting analysis..."
    );

    // STEP 1
    const analysis =
      await withTimeout(
        understandProduct(idea),
        "Product Analysis"
      );

    // STEP 2
    const competitors =
      await withTimeout(
        discoverCompetitors(
          analysis
        ),
        "Competitor Discovery"
      );

    // STEP 3
    const [
      recommendationsResult,
      leadsResult,
      competitorAnalysisResult,
      featureComparisonResult,
      scoringResult,
      swotResult,
      roadmapResult,
      revenueModelsResult,
      marketSizeResult,
    ] = await Promise.allSettled([
      generateRecommendations(
        analysis,
        competitors
      ),

      generateLeads(
        analysis,
        competitors
      ),

      analyzeCompetitors(
        analysis,
        competitors
      ),

      generateFeatureComparison(
        analysis,
        competitors
      ),

      generateScores(
        analysis,
        competitors
      ),

      generateSWOT(
        analysis,
        competitors
      ),

      generateRoadmap(
        analysis
      ),

      generateRevenueModels(
        analysis
      ),

      estimateMarketSize(
        analysis
      ),
    ]);

    const recommendations =
      recommendationsResult.status ===
      "fulfilled"
        ? (
            recommendationsResult.value as RecommendationResult
          ).recommendations
        : [];

    const leads =
      leadsResult.status ===
      "fulfilled"
        ? (leadsResult.value as Lead[])
        : [];

    const competitorAnalysis =
      competitorAnalysisResult.status ===
      "fulfilled"
        ? (competitorAnalysisResult.value as FeatureGapResult)
        : {
            strengths: [],
            opportunities: [],
            gaps: [],
          };

    const featureComparison =
      featureComparisonResult.status ===
      "fulfilled"
        ? (featureComparisonResult.value as FeatureComparisonResult)
        : {
            comparison: [],
          };

    const scoring =
      scoringResult.status ===
      "fulfilled"
        ? (scoringResult.value as ScoringResult)
        : {
            scores: {
              marketOpportunity: 0,
              competitionRisk: 0,
              revenuePotential: 0,
              executionDifficulty: 0,
              investmentReadiness: 0,
              overallScore: 0,
            },
            biggestThreat: {
              title:
                "Unavailable",
              description:
                "Scoring could not be generated.",
            },
            buildNext: [],
            todaysActions: [],
          };

    const swot =
      swotResult.status ===
      "fulfilled"
        ? (swotResult.value as SWOTAnalysis)
        : {
            strengths: [],
            weaknesses: [],
            opportunities: [],
            threats: [],
          };

    const roadmap =
      roadmapResult.status ===
      "fulfilled"
        ? (roadmapResult.value as Roadmap)
        : {
            month1: {
              title: "Month 1",
              tasks: [],
            },
            month2: {
              title: "Month 2",
              tasks: [],
            },
            month3: {
              title: "Month 3",
              tasks: [],
            },
          };

    const revenueModels =
      revenueModelsResult.status ===
      "fulfilled"
        ? (revenueModelsResult.value as RevenueModelResult)
        : {
            models: [],
          };

    const marketSize =
      marketSizeResult.status ===
      "fulfilled"
        ? (marketSizeResult.value as MarketSize)
        : {
            tam: "N/A",
            sam: "N/A",
            som: "N/A",
            explanation:
              "Market size unavailable.",
          };

    // STEP 4
    let decisionMakers: DecisionMaker[] =
      [];

    if (leads.length > 0) {
      try {
        decisionMakers =
          await withTimeout(
            generateDecisionMakers(
              leads
            ),
            "Decision Makers"
          );
      } catch (error) {
        console.error(
          "[Decision Makers]",
          error
        );
      }
    }

    const duration =
      Date.now() - start;

    console.log(
      `[NEXUS] Analysis completed in ${duration}ms`
    );

    return NextResponse.json({
      success: true,

      meta: {
        duration,
      },

      data: {
        analysis,
        competitors,
        recommendations,
        competitorAnalysis,
        leads,
        featureComparison,
        scoring,
        decisionMakers,
        swot,
        roadmap,
        revenueModels,
        marketSize,
      },
    });
  } catch (error) {
    console.error(
      "[NEXUS] Fatal Error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Analysis failed",
      },
      {
        status: 500,
      }
    );
  }
}