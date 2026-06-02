import { Recommendation } from "@/src/types/recommendation";

import {
  Sparkles,
  ArrowUpRight,
  Zap,
  AlertTriangle,
  Flag,
} from "lucide-react";

interface Props {
  recommendation: Recommendation;
}

export default function RecommendationCard({
  recommendation,
}: Props) {
  const priority =
    recommendation.priority?.toLowerCase();

  const priorityConfig = {
    high: {
      label: "High Priority",
      icon: (
        <AlertTriangle
          size={14}
        />
      ),
      className:
        "border-red-500/20 bg-red-500/10 text-red-400",
    },
    medium: {
      label: "Medium Priority",
      icon: (
        <Flag size={14} />
      ),
      className:
        "border-amber-500/20 bg-amber-500/10 text-amber-400",
    },
    low: {
      label: "Low Priority",
      icon: (
        <Zap size={14} />
      ),
      className:
        "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
    },
  };

  const current =
    priorityConfig[
      priority as keyof typeof priorityConfig
    ] ??
    priorityConfig.medium;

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

        <div className="flex items-start justify-between gap-4">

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
                {recommendation.title}
              </h3>

              <p className="text-zinc-500 text-sm mt-1">
                AI Strategic Recommendation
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

        {/* Content */}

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
            {recommendation.reason}
          </p>
        </div>

        {/* Footer */}

        <div className="flex items-center justify-between mt-5">
          <span className="text-sm text-zinc-500">
            Generated from competitor &
            market intelligence
          </span>

          <ArrowUpRight
            size={18}
            className="
            text-zinc-500
            group-hover:text-violet-400
            transition-colors
            "
          />
        </div>
      </div>
    </div>
  );
}