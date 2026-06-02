import OpportunityChart from "@/components/charts/opportunity-chart";
import RecommendationChart from "@/components/charts/recommendation-chart";
import CompetitorChart from "@/components/charts/competitor-chart";

import { Recommendation } from "@/src/types/recommendation";
import { Competitor } from "@/src/types/competitor";

import {
  BarChart3,
  TrendingUp,
  Brain,
} from "lucide-react";

interface Props {
  competitors: Competitor[];
  recommendations: Recommendation[];
  opportunities: string[];
}

export default function DashboardMetrics({
  competitors,
  recommendations,
  opportunities,
}: Props) {
  return (
    <section className="space-y-6">

      {/* Section Header */}

      <div className="flex items-center gap-4">
        <div
          className="
          h-12
          w-12
          rounded-2xl
          bg-violet-500/15
          border
          border-violet-500/20
          flex
          items-center
          justify-center
          "
        >
          <BarChart3
            size={22}
            className="text-violet-400"
          />
        </div>

        <div>
          <h2 className="text-3xl font-black">
            Intelligence Analytics
          </h2>

          <p className="text-zinc-500">
            AI-generated market insights and
            competitive intelligence.
          </p>
        </div>
      </div>

      {/* Main Charts */}

      <div className="grid lg:grid-cols-2 gap-6">

        {/* Competitor Intelligence */}

        <div
          className="
          rounded-[28px]
          border
          border-white/10
          bg-white/[0.03]
          backdrop-blur-xl
          p-6
          "
        >
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp
              size={18}
              className="text-cyan-400"
            />

            <div>
              <h3 className="font-bold text-lg">
                Competitor Intelligence
              </h3>

              <p className="text-sm text-zinc-500">
                Market positioning and landscape
                analysis.
              </p>
            </div>
          </div>

          <CompetitorChart
            competitors={competitors}
          />
        </div>

        {/* Strategic Recommendations */}

        <div
          className="
          rounded-[28px]
          border
          border-white/10
          bg-white/[0.03]
          backdrop-blur-xl
          p-6
          "
        >
          <div className="flex items-center gap-3 mb-6">
            <Brain
              size={18}
              className="text-fuchsia-400"
            />

            <div>
              <h3 className="font-bold text-lg">
                Strategic Recommendations
              </h3>

              <p className="text-sm text-zinc-500">
                AI-generated growth and execution
                priorities.
              </p>
            </div>
          </div>

          <RecommendationChart
            recommendations={
              recommendations
            }
          />
        </div>

        {/* Opportunities */}

        <div
          className="
          lg:col-span-2
          rounded-[28px]
          border
          border-white/10
          bg-white/[0.03]
          backdrop-blur-xl
          p-6
          "
        >
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp
              size={18}
              className="text-emerald-400"
            />

            <div>
              <h3 className="font-bold text-lg">
                Opportunity Landscape
              </h3>

              <p className="text-sm text-zinc-500">
                Unexplored opportunities identified
                through competitor gap analysis.
              </p>
            </div>
          </div>

          <OpportunityChart
            opportunities={opportunities}
          />
        </div>
      </div>
    </section>
  );
}