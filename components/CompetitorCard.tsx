import { Competitor } from "@/src/types/competitor";

import {
  Globe,
  Users,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Sparkles,
} from "lucide-react";

interface Props {
  competitor: Competitor;
}

export default function CompetitorCard({
  competitor,
}: Props) {
  return (
    <div
      className="
      group
      relative
      overflow-hidden
      rounded-[32px]
      border
      border-white/10
      bg-white/[0.03]
      backdrop-blur-xl
      p-7
      transition-all
      duration-300
      hover:border-violet-500/30
      hover:bg-white/[0.05]
      hover:-translate-y-1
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
        bg-gradient-to-br
        from-violet-500/10
        via-transparent
        to-cyan-500/10
        "
      />

      <div className="relative z-10">

        {/* Header */}

        <div className="flex justify-between items-start gap-4">

          <div>
            <div className="flex items-center gap-3">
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
                <Sparkles
                  size={20}
                  className="text-violet-400"
                />
              </div>

              <div>
                <h3 className="text-2xl font-black">
                  {competitor.name}
                </h3>

                <a
                  href={competitor.website}
                  target="_blank"
                  rel="noreferrer"
                  className="
                  mt-1
                  inline-flex
                  items-center
                  gap-2
                  text-sm
                  text-cyan-400
                  hover:text-cyan-300
                  "
                >
                  <Globe size={14} />

                  Visit Website

                  <ExternalLink
                    size={14}
                  />
                </a>
              </div>
            </div>
          </div>

          <div
            className="
            rounded-full
            border
            border-emerald-500/20
            bg-emerald-500/10
            px-4
            py-2
            text-sm
            font-medium
            text-emerald-400
            "
          >
            {competitor.pricing}
          </div>
        </div>

        {/* Description */}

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
            {competitor.description}
          </p>
        </div>

        {/* Audience */}

        <div className="mt-6">
          <div className="flex items-center gap-2 mb-3">
            <Users
              size={18}
              className="text-cyan-400"
            />

            <h4 className="font-semibold">
              Target Audience
            </h4>
          </div>

          <div
            className="
            rounded-2xl
            bg-white/5
            border
            border-white/10
            p-4
            "
          >
            <p className="text-zinc-400">
              {competitor.targetAudience}
            </p>
          </div>
        </div>

        {/* Features */}

        <div className="mt-6">
          <h4 className="font-semibold mb-4">
            Key Features
          </h4>

          <div className="flex flex-wrap gap-2">
            {competitor.features.map(
              (feature) => (
                <span
                  key={feature}
                  className="
                  rounded-full
                  border
                  border-violet-500/20
                  bg-violet-500/10
                  px-3
                  py-2
                  text-sm
                  text-violet-300
                  "
                >
                  {feature}
                </span>
              )
            )}
          </div>
        </div>

        {/* SWOT */}

        <div className="grid md:grid-cols-2 gap-5 mt-8">

          {/* Strengths */}

          <div
            className="
            rounded-2xl
            border
            border-emerald-500/20
            bg-emerald-500/5
            p-5
            "
          >
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2
                size={18}
                className="text-emerald-400"
              />

              <h4 className="font-semibold text-emerald-400">
                Strengths
              </h4>
            </div>

            <ul className="space-y-3">
              {competitor.strengths.map(
                (strength) => (
                  <li
                    key={strength}
                    className="
                    text-sm
                    text-zinc-300
                    leading-relaxed
                    "
                  >
                    • {strength}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Weaknesses */}

          <div
            className="
            rounded-2xl
            border
            border-red-500/20
            bg-red-500/5
            p-5
            "
          >
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle
                size={18}
                className="text-red-400"
              />

              <h4 className="font-semibold text-red-400">
                Weaknesses
              </h4>
            </div>

            <ul className="space-y-3">
              {competitor.weaknesses.map(
                (weakness) => (
                  <li
                    key={weakness}
                    className="
                    text-sm
                    text-zinc-300
                    leading-relaxed
                    "
                  >
                    • {weakness}
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}