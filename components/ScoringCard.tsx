import {
  ArrowUpRight,
  TrendingUp,
} from "lucide-react";

interface Props {
  title: string;
  value: number;
}

export default function ScoringCard({
  title,
  value,
}: Props) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;

  const progress =
    circumference -
    (value / 100) * circumference;

  const getScoreColor = () => {
    if (value >= 80)
      return {
        text: "text-emerald-400",
        stroke: "#34d399",
        glow:
          "hover:shadow-[0_0_50px_rgba(52,211,153,0.18)]",
      };

    if (value >= 60)
      return {
        text: "text-yellow-400",
        stroke: "#facc15",
        glow:
          "hover:shadow-[0_0_50px_rgba(250,204,21,0.18)]",
      };

    return {
      text: "text-rose-400",
      stroke: "#fb7185",
      glow:
        "hover:shadow-[0_0_50px_rgba(251,113,133,0.18)]",
    };
  };

  const scoreStyle = getScoreColor();

  return (
    <div
      className={`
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
        p-6
        transition-all
        duration-500
        hover:-translate-y-1
        ${scoreStyle.glow}
      `}
    >
      {/* Background Glow */}
      <div
        className="
          absolute
          inset-0
          opacity-0
          group-hover:opacity-100
          transition-opacity
          duration-500
          bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_45%)]
        "
      />

      <div className="relative">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <p
              className="
                text-sm
                uppercase
                tracking-wider
                text-zinc-500
              "
            >
              {title}
            </p>

            <p className="mt-2 text-zinc-400 text-sm">
              Competitive Score
            </p>
          </div>

          <div
            className="
              h-10
              w-10
              rounded-xl
              bg-white/5
              border
              border-white/10
              flex
              items-center
              justify-center
            "
          >
            <ArrowUpRight size={18} />
          </div>
        </div>

        {/* Circular Score */}
        <div className="mt-8 flex justify-center">
          <div className="relative h-32 w-32">
            <svg
              className="-rotate-90"
              width="128"
              height="128"
            >
              {/* Background Ring */}
              <circle
                cx="64"
                cy="64"
                r={radius}
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="10"
                fill="none"
              />

              {/* Progress Ring */}
              <circle
                cx="64"
                cy="64"
                r={radius}
                stroke={scoreStyle.stroke}
                strokeWidth="10"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={progress}
                style={{
                  transition:
                    "stroke-dashoffset 1s ease",
                }}
              />
            </svg>

            <div
              className="
                absolute
                inset-0
                flex
                flex-col
                items-center
                justify-center
              "
            >
              <h3
                className={`
                  text-4xl
                  font-bold
                  ${scoreStyle.text}
                `}
              >
                {value}
              </h3>

              <span className="text-xs text-zinc-500">
                /100
              </span>
            </div>
          </div>
        </div>

        {/* Score Status */}
        <div className="mt-6 text-center">
          <div
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-white/10
              bg-white/5
              px-3
              py-1
              text-sm
            "
          >
            <TrendingUp
              size={14}
              className={scoreStyle.text}
            />

            <span className={scoreStyle.text}>
              {value >= 80
                ? "Excellent"
                : value >= 60
                ? "Strong"
                : "Needs Improvement"}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div
          className="
            mt-6
            pt-4
            border-t
            border-white/5
            flex
            justify-between
            items-center
          "
        >
          <span className="text-xs text-zinc-500">
            AI Evaluation
          </span>

          <span
            className={`
              text-xs
              font-medium
              ${scoreStyle.text}
            `}
          >
            Live Analysis
          </span>
        </div>
      </div>
    </div>
  );
}