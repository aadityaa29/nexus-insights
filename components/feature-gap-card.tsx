import { FeatureGap } from "@/src/types/feature-gap";

import {
  Lightbulb,
  Target,
  AlertCircle,
  Trophy,
  Sparkles,
} from "lucide-react";

interface Props {
  gap: FeatureGap;
}

export default function FeatureGapCard({
  gap,
}: Props) {
  const importance =
    gap.importance?.toLowerCase();

  const importanceConfig = {
    high: {
      label: "High Opportunity",
      icon: (
        <AlertCircle size={14} />
      ),
      className:
        "border-red-500/20 bg-red-500/10 text-red-400",
    },
    medium: {
      label: "Medium Opportunity",
      icon: (
        <Target size={14} />
      ),
      className:
        "border-amber-500/20 bg-amber-500/10 text-amber-400",
    },
    low: {
      label: "Emerging Opportunity",
      icon: (
        <Lightbulb size={14} />
      ),
      className:
        "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
    },
  };

  const current =
    importanceConfig[
      importance as keyof typeof importanceConfig
    ] ??
    importanceConfig.medium;

  return (
    <div
      className="
      group
      relative
      overflow-hidden
      rounded-[28px]
      border
      border-white/10
      bg-white/[0.03]
      backdrop-blur-xl
      p-6
      transition-all
      duration-300
      hover:border-violet-500/30
      hover:bg-white/[0.05]
      hover:-translate-y-1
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
        bg-gradient-to-br
        from-violet-500/10
        via-transparent
        to-cyan-500/10
        "
      />

      <div className="relative z-10">

        {/* Header */}

        <div className="flex justify-between items-start gap-4">

          <div className="flex gap-4">
            <div
              className="
              h-12
              w-12
              rounded-2xl
              border
              border-violet-500/20
              bg-violet-500/10
              flex
              items-center
              justify-center
              "
            >
              <Sparkles
                size={20}
                className="text-violet-400"
              />
            </div>

            <div>
              <h3 className="text-xl font-bold">
                {gap.feature}
              </h3>

              <p className="text-zinc-500 text-sm mt-1">
                Feature Gap Intelligence
              </p>
            </div>
          </div>

          <div
            className={`
              flex
              items-center
              gap-2
              px-3
              py-2
              rounded-full
              border
              text-xs
              font-medium
              whitespace-nowrap
              ${current.className}
            `}
          >
            {current.icon}
            {current.label}
          </div>
        </div>

        {/* Analysis */}

        <div
          className="
          mt-6
          rounded-2xl
          border
          border-white/10
          bg-black/20
          p-5
          "
        >
          <p className="text-zinc-300 leading-relaxed">
            {gap.reason}
          </p>
        </div>

        {/* Competitors */}

        <div className="mt-6">
          <div className="flex items-center gap-2 mb-4">
            <Trophy
              size={18}
              className="text-cyan-400"
            />

            <h4 className="font-semibold">
              Competitors Owning This Feature
            </h4>
          </div>

          <div className="flex flex-wrap gap-3">
            {gap.ownedByCompetitors.map(
              (competitor) => (
                <div
                  key={competitor}
                  className="
                  rounded-full
                  border
                  border-cyan-500/20
                  bg-cyan-500/10
                  px-4
                  py-2
                  text-sm
                  text-cyan-300
                  "
                >
                  {competitor}
                </div>
              )
            )}
          </div>
        </div>

        {/* Footer */}

        <div
          className="
          mt-6
          flex
          items-center
          justify-between
          border-t
          border-white/10
          pt-4
          "
        >
          <span className="text-sm text-zinc-500">
            Opportunity identified through
            competitive analysis
          </span>

          <Lightbulb
            size={18}
            className="text-violet-400"
          />
        </div>
      </div>
    </div>
  );
}