import { ProductAnalysis } from "@/src/types/analysis";
import { FeatureGapResult } from "@/src/types/feature-gap";

import StatsGrid from "./stats-grid";

import OpportunityCard from "@/components/opportunity-card";
import StrengthCard from "@/components/strength-card";

import {
  Sparkles,
  Users,
  Building2,
  Target,
} from "lucide-react";

interface Props {
  analysis: ProductAnalysis;
  competitorCount: number;
  recommendationCount: number;
  leadCount: number;
  competitorAnalysis: FeatureGapResult;
}

export default function DashboardOverview({
  analysis,
  competitorCount,
  recommendationCount,
  leadCount,
  competitorAnalysis,
}: Props) {
  return (
    <div className="space-y-10 mt-6">

      {/* Stats */}

      <StatsGrid
        industry={analysis.industry}
        competitors={competitorCount}
        recommendations={recommendationCount}
        leads={leadCount}
      />

      {/* Executive Summary */}

      <section
        className="
        relative
        overflow-hidden
        rounded-[32px]
        border
        border-white/10
        bg-white/[0.03]
        backdrop-blur-2xl
        p-8
        "
      >
        <div className="absolute inset-0 bg-gradient-to-r from-violet-500/10 via-transparent to-cyan-500/10" />

        <div className="relative">
          <div className="flex items-center gap-3 mb-6">
            <div
              className="
              h-12
              w-12
              rounded-2xl
              bg-violet-500/20
              flex
              items-center
              justify-center
              "
            >
              <Sparkles
                size={22}
                className="text-violet-400"
              />
            </div>

            <div>
              <h2 className="text-3xl font-black">
                Executive Analysis
              </h2>

              <p className="text-zinc-500">
                AI generated startup intelligence
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-5 mb-8">
            <div
              className="
              rounded-2xl
              border
              border-white/10
              bg-white/5
              p-5
              "
            >
              <div className="flex items-center gap-3 mb-3">
                <Building2
                  size={18}
                  className="text-violet-400"
                />

                <span className="text-zinc-400 text-sm uppercase tracking-wider">
                  Industry
                </span>
              </div>

              <h3 className="text-xl font-bold">
                {analysis.industry}
              </h3>
            </div>

            <div
              className="
              rounded-2xl
              border
              border-white/10
              bg-white/5
              p-5
              "
            >
              <div className="flex items-center gap-3 mb-3">
                <Users
                  size={18}
                  className="text-cyan-400"
                />

                <span className="text-zinc-400 text-sm uppercase tracking-wider">
                  Target Audience
                </span>
              </div>

              <h3 className="text-xl font-bold">
                {analysis.audience}
              </h3>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-4">
              <Target
                size={18}
                className="text-fuchsia-400"
              />

              <span className="font-semibold">
                Market Keywords
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              {analysis.keywords.map(
                (keyword) => (
                  <span
                    key={keyword}
                    className="
                    px-4
                    py-2
                    rounded-full
                    border
                    border-violet-500/20
                    bg-violet-500/10
                    text-violet-300
                    text-sm
                    "
                  >
                    {keyword}
                  </span>
                )
              )}
            </div>
          </div>

          <div
            className="
            mt-8
            rounded-2xl
            border
            border-white/10
            bg-black/30
            p-6
            "
          >
            <h3 className="font-bold mb-4">
              AI Summary
            </h3>

            <p className="text-zinc-300 leading-relaxed">
              {analysis.summary}
            </p>
          </div>
        </div>
      </section>

      {/* Market Opportunities */}

      <section
        className="
        rounded-[32px]
        border
        border-white/10
        bg-white/[0.03]
        backdrop-blur-xl
        p-8
        "
      >
        <div className="mb-6">
          <h2 className="text-3xl font-black">
            Market Opportunities
          </h2>

          <p className="text-zinc-500 mt-2">
            High-value opportunities discovered
            through competitive intelligence.
          </p>
        </div>

        <div className="grid gap-4">
          {competitorAnalysis.opportunities.map(
            (opportunity) => (
              <OpportunityCard
                key={opportunity}
                opportunity={opportunity}
              />
            )
          )}
        </div>
      </section>

      {/* Strengths */}

      <section
        className="
        rounded-[32px]
        border
        border-white/10
        bg-white/[0.03]
        backdrop-blur-xl
        p-8
        "
      >
        <div className="mb-6">
          <h2 className="text-3xl font-black">
            Competitive Advantages
          </h2>

          <p className="text-zinc-500 mt-2">
            Core strengths identified by AI.
          </p>
        </div>

        <div className="grid gap-4">
          {competitorAnalysis.strengths.map(
            (strength) => (
              <StrengthCard
                key={strength}
                strength={strength}
              />
            )
          )}
        </div>
      </section>
    </div>
  );
}