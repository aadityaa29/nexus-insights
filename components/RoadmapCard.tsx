import { RoadmapPhase } from "@/src/types/roadmap";

import {
  Rocket,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

interface Props {
  phase: RoadmapPhase;
}

export default function RoadmapCard({
  phase,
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

        <div className="flex items-center gap-4 mb-6">
          <div
            className="
            h-12
            w-12
            rounded-2xl
            bg-violet-500/10
            border
            border-violet-500/20
            flex
            items-center
            justify-center
            "
          >
            <Rocket
              size={20}
              className="text-violet-400"
            />
          </div>

          <div>
            <h3 className="text-2xl font-black">
              {phase.title}
            </h3>

            <p className="text-zinc-500 text-sm">
              Execution Phase
            </p>
          </div>
        </div>

        {/* Timeline */}

        <div className="space-y-4">
          {phase.tasks.map(
            (task, index) => (
              <div
                key={task}
                className="
                flex
                gap-4
                items-start
                "
              >
                <div className="flex flex-col items-center">
                  <div
                    className="
                    h-8
                    w-8
                    rounded-full
                    bg-emerald-500/10
                    border
                    border-emerald-500/20
                    flex
                    items-center
                    justify-center
                    "
                  >
                    <CheckCircle2
                      size={16}
                      className="text-emerald-400"
                    />
                  </div>

                  {index !==
                    phase.tasks.length -
                      1 && (
                    <div
                      className="
                      w-px
                      flex-1
                      bg-white/10
                      mt-2
                      "
                    />
                  )}
                </div>

                <div
                  className="
                  flex-1
                  rounded-2xl
                  border
                  border-white/10
                  bg-black/20
                  p-4
                  "
                >
                  <p className="text-zinc-300">
                    {task}
                  </p>
                </div>
              </div>
            )
          )}
        </div>

        {/* Footer */}

        <div
          className="
          mt-6
          pt-4
          border-t
          border-white/10
          flex
          items-center
          justify-between
          "
        >
          <span className="text-sm text-zinc-500">
            Founder Execution Roadmap
          </span>

          <ArrowRight
            size={18}
            className="
            text-violet-400
            transition-transform
            group-hover:translate-x-1
            "
          />
        </div>
      </div>
    </div>
  );
}