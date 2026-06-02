import {
  ShieldAlert,
  TriangleAlert,
  TrendingDown,
  ArrowUpRight,
} from "lucide-react";

import {
  StartupThreat,
} from "@/src/types/scoring";

interface Props {
  threat: StartupThreat;
}

export default function ThreatCard({
  threat,
}: Props) {
  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-red-500/20
        bg-gradient-to-br
        from-zinc-900
        via-zinc-950
        to-black
        p-7
        transition-all
        duration-500
        hover:-translate-y-1
        hover:border-red-500/40
        hover:shadow-[0_0_70px_rgba(239,68,68,0.18)]
      "
    >
      {/* Hover Glow */}
      <div
        className="
          absolute
          inset-0
          opacity-0
          group-hover:opacity-100
          transition-opacity
          duration-500
          bg-[radial-gradient(circle_at_top_right,rgba(239,68,68,0.15),transparent_45%)]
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
                from-red-500
                to-rose-600
                flex
                items-center
                justify-center
                shadow-lg
              "
            >
              <ShieldAlert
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
                {threat.title}
              </h3>

              <p className="text-sm text-zinc-500">
                Strategic Risk Analysis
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

        {/* Risk Badge */}
        <div className="mt-5">
          <span
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-red-500/20
              bg-red-500/10
              px-4
              py-2
              text-sm
              font-medium
              text-red-300
            "
          >
            <TriangleAlert size={14} />
            High Priority Threat
          </span>
        </div>

        {/* Description */}
        <div
          className="
            mt-6
            rounded-2xl
            border
            border-red-500/10
            bg-red-500/[0.04]
            p-5
          "
        >
          <p
            className="
              text-zinc-300
              leading-relaxed
            "
          >
            {threat.description}
          </p>
        </div>

        {/* Impact Analysis */}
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
          <div className="flex items-center gap-2 mb-3">
            <TrendingDown
              size={18}
              className="text-red-400"
            />

            <h4
              className="
                font-semibold
                text-red-400
              "
            >
              Potential Impact
            </h4>
          </div>

          <p className="text-sm text-zinc-400 leading-relaxed">
            This threat may affect market position,
            growth velocity, customer acquisition,
            product differentiation, or long-term
            business sustainability if not addressed
            proactively.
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
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-red-400" />

            <span className="text-xs text-zinc-500">
              Risk Monitoring Active
            </span>
          </div>

          <span
            className="
              text-xs
              font-medium
              text-red-400
            "
          >
            AI Threat Detection
          </span>
        </div>
      </div>
    </div>
  );
}