import {
  DollarSign,
  Sparkles,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

import { RevenueModel } from "@/src/types/revenue-model";

interface Props {
  model: RevenueModel;
}

export default function RevenueModelCard({
  model,
}: Props) {
  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-gradient-to-br
        from-zinc-900
        via-zinc-950
        to-black
        p-7
        transition-all
        duration-500
        hover:-translate-y-1
        hover:border-emerald-500/40
        hover:shadow-[0_0_70px_rgba(16,185,129,0.15)]
      "
    >
      {/* Glow */}
      <div
        className="
          absolute
          inset-0
          opacity-0
          group-hover:opacity-100
          transition-opacity
          duration-500
          bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.18),transparent_45%)]
        "
      />

      <div className="relative">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex gap-4">
            <div
              className="
                h-14
                w-14
                rounded-2xl
                bg-gradient-to-br
                from-emerald-500
                to-green-600
                flex
                items-center
                justify-center
                shadow-lg
              "
            >
              <DollarSign
                size={24}
                className="text-white"
              />
            </div>

            <div>
              <h3
                className="
                  text-xl
                  font-bold
                  text-white
                "
              >
                {model.name}
              </h3>

              <p className="text-sm text-zinc-500">
                Revenue Strategy
              </p>
            </div>
          </div>

          <div
            className="
              h-10
              w-10
              rounded-xl
              border
              border-white/10
              bg-white/5
              flex
              items-center
              justify-center
            "
          >
            <ArrowUpRight size={18} />
          </div>
        </div>

        {/* Strategy Badge */}
        <div className="mt-5">
          <span
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-emerald-500/20
              bg-emerald-500/10
              px-4
              py-2
              text-sm
              text-emerald-300
            "
          >
            <Sparkles size={14} />
            AI Recommended
          </span>
        </div>

        {/* Description */}
        <div
          className="
            mt-6
            rounded-2xl
            border
            border-white/5
            bg-white/[0.03]
            p-5
          "
        >
          <p
            className="
              text-zinc-300
              leading-relaxed
            "
          >
            {model.description}
          </p>
        </div>

        {/* Impact Section */}
        <div
          className="
            mt-6
            rounded-2xl
            border
            border-emerald-500/15
            bg-emerald-500/[0.04]
            p-5
          "
        >
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp
              size={18}
              className="text-emerald-400"
            />

            <h4
              className="
                font-semibold
                text-emerald-400
              "
            >
              Potential Impact
            </h4>
          </div>

          <p className="text-sm text-zinc-300">
            This monetization strategy aligns with
            the market opportunity identified by
            Nexus Insights and may improve revenue
            scalability, customer retention, and
            long-term growth potential.
          </p>
        </div>

        {/* Footer */}
        <div
          className="
            mt-7
            pt-5
            border-t
            border-white/5
            flex
            items-center
            justify-between
          "
        >
          <span className="text-xs text-zinc-500">
            Monetization Analysis
          </span>

          <div
            className="
              flex
              items-center
              gap-2
            "
          >
            <div className="h-2 w-2 rounded-full bg-emerald-400" />

            <span
              className="
                text-xs
                font-medium
                text-emerald-400
              "
            >
              Growth Opportunity
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}