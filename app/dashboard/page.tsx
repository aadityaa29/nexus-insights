"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { useAnalysisStore } from "@/src/store/analysis-store";

import DashboardLayout from "@/src/features/dashboard/components/dashboard-layout";
import DashboardTabs from "@/src/features/dashboard/components/dashboard-tabs";
import DashboardOverview from "@/src/features/dashboard/components/dashboard-overview";
import DashboardMetrics from "@/src/features/dashboard/components/dashboard-metrics";

import CompetitorCard from "@/components/CompetitorCard";
import RecommendationCard from "@/components/RecommendationCard";
import FeatureGapCard from "@/components/feature-gap-card";
import LeadCard from "@/components/lead-card";

import MarketSizeCard from "@/components/MarketSizeCard";
import RevenueModelCard from "@/components/RevenueModelCard";
import RoadmapCard from "@/components/RoadmapCard";

import ScoringCard from "@/components/ScoringCard";
import ThreatCard from "@/components/ThreatCard";
import ActionCard from "@/components/ActionCard";
import SwotCard from "@/components/SwotCard";

import FeatureComparisonTable from "@/components/FeatureComparisonTable";

import StartupScoreChart from "@/components/charts/startup-score-chart";

export default function DashboardPage() {
  const router = useRouter();

  const { result } =
    useAnalysisStore();

  useEffect(() => {
    if (!result) {
      router.replace("/");
    }
  }, [result, router]);

  if (!result) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading...
      </main>
    );
  }

  const overviewContent = (
    <div className="space-y-8">

      <DashboardOverview
        analysis={result.analysis}
        competitorCount={
          result.competitors.length
        }
        recommendationCount={
          result.recommendations.length
        }
        leadCount={
          result.leads.length
        }
        competitorAnalysis={
          result.competitorAnalysis
        }
      />

      <div>
        <h2 className="text-2xl font-bold mb-5">
          Startup Score
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          <ScoringCard
            title="Market Opportunity"
            value={
              result.scoring.scores
                .marketOpportunity
            }
          />

          <ScoringCard
            title="Competition Risk"
            value={
              result.scoring.scores
                .competitionRisk
            }
          />

          <ScoringCard
            title="Revenue Potential"
            value={
              result.scoring.scores
                .revenuePotential
            }
          />

          <ScoringCard
            title="Execution Difficulty"
            value={
              result.scoring.scores
                .executionDifficulty
            }
          />

          <ScoringCard
            title="Investment Readiness"
            value={
              result.scoring.scores
                .investmentReadiness
            }
          />

          <ScoringCard
            title="Overall Score"
            value={
              result.scoring.scores
                .overallScore
            }
          />
        </div>
      </div>

      <StartupScoreChart
        scores={
          result.scoring.scores
        }
      />

      <ThreatCard
        threat={
          result.scoring
            .biggestThreat
        }
      />

      <div className="grid md:grid-cols-2 gap-6">
        <SwotCard
          title="Strengths"
          items={
            result.swot.strengths
          }
        />

        <SwotCard
          title="Weaknesses"
          items={
            result.swot.weaknesses
          }
        />

        <SwotCard
          title="Opportunities"
          items={
            result.swot
              .opportunities
          }
        />

        <SwotCard
          title="Threats"
          items={
            result.swot.threats
          }
        />
      </div>

      <MarketSizeCard
        market={
          result.marketSize
        }
      />

      <DashboardMetrics
        competitors={
          result.competitors
        }
        recommendations={
          result.recommendations
        }
        opportunities={
          result
            .competitorAnalysis
            .opportunities
        }
      />
    </div>
  );

  const competitorContent = (
    <div className="space-y-8">

      <FeatureComparisonTable
        comparison={
          result.featureComparison
        }
      />

      <div className="grid md:grid-cols-2 gap-5">
        {result.competitors.map(
          (competitor) => (
            <CompetitorCard
              key={
                competitor.name
              }
              competitor={
                competitor
              }
            />
          )
        )}
      </div>
    </div>
  );

  const recommendationContent = (
    <div className="space-y-8">

      <div className="grid gap-4">
        {result.recommendations.map(
          (
            recommendation
          ) => (
            <RecommendationCard
              key={
                recommendation.title
              }
              recommendation={
                recommendation
              }
            />
          )
        )}
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-5">
          Revenue Models
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          {result.revenueModels.models.map(
            (model) => (
              <RevenueModelCard
                key={
                  model.name
                }
                model={
                  model
                }
              />
            )
          )}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-5">
          Build Next
        </h2>

        <div className="grid gap-4">
          {result.scoring.buildNext.map(
            (action) => (
              <ActionCard
                key={
                  action.title
                }
                action={
                  action
                }
              />
            )
          )}
        </div>
      </div>
    </div>
  );

  const gapContent = (
    <div className="space-y-4">
      {result.competitorAnalysis.gaps.map(
        (gap) => (
          <FeatureGapCard
            key={
              gap.feature
            }
            gap={gap}
          />
        )
      )}
    </div>
  );

  const leadsContent = (
    <div className="space-y-8">

      <div className="grid md:grid-cols-2 gap-5">
        {result.leads.map(
          (lead) => (
            <LeadCard
              key={lead.name}
              lead={lead}
            />
          )
        )}
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-5">
          90 Day Roadmap
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          <RoadmapCard
            phase={
              result.roadmap
                .month1
            }
          />

          <RoadmapCard
            phase={
              result.roadmap
                .month2
            }
          />

          <RoadmapCard
            phase={
              result.roadmap
                .month3
            }
          />
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-5">
          Today's Actions
        </h2>

        <div className="grid gap-4">
          {result.scoring.todaysActions.map(
            (action) => (
              <ActionCard
                key={
                  action.title
                }
                action={
                  action
                }
              />
            )
          )}
        </div>
      </div>
    </div>
  );

  return (
    <main
      className="
      min-h-screen
      bg-black
      text-white
      p-6
      "
    >
      <DashboardLayout>

        <div>
          <h1 className="text-5xl font-black">
            Nexus Insights
          </h1>

          <p className="text-zinc-400 mt-2">
            AI Founder Intelligence Dashboard
          </p>
        </div>

        <DashboardTabs
          overview={
            overviewContent
          }
          competitors={
            competitorContent
          }
          recommendations={
            recommendationContent
          }
          gaps={gapContent}
          leads={
            leadsContent
          }
        />

      </DashboardLayout>
    </main>
  );
}