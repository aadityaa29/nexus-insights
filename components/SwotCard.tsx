import {
  ShieldCheck,
  AlertTriangle,
  TrendingUp,
  Target,
} from "lucide-react";

interface Props {
  title: string;
  items: string[];
}

export default function SwotCard({
  title,
  items,
}: Props) {
  const config = {
    Strengths: {
      icon: ShieldCheck,
      iconColor: "text-emerald-400",
      badge:
        "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
      card:
        "hover:border-emerald-500/30",
    },

    Weaknesses: {
      icon: AlertTriangle,
      iconColor: "text-red-400",
      badge:
        "bg-red-500/10 border-red-500/20 text-red-400",
      card:
        "hover:border-red-500/30",
    },

    Opportunities: {
      icon: TrendingUp,
      iconColor: "text-cyan-400",
      badge:
        "bg-cyan-500/10 border-cyan-500/20 text-cyan-400",
      card:
        "hover:border-cyan-500/30",
    },

    Threats: {
      icon: Target,
      iconColor: "text-amber-400",
      badge:
        "bg-amber-500/10 border-amber-500/20 text-amber-400",
      card:
        "hover:border-amber-500/30",
    },
  };

  const current =
    config[
      title as keyof typeof config
    ] ?? config.Strengths;

  const Icon = current.icon;

  return (
    <div
      className={`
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
      hover:bg-white/[0.05]
      hover:-translate-y-1
      ${current.card}
    `}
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

        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div
              className="
              h-12
              w-12
              rounded-2xl
              border
              border-white/10
              bg-white/5
              flex
              items-center
              justify-center
              "
            >
              <Icon
                size={20}
                className={
                  current.iconColor
                }
              />
            </div>

            <div>
              <h3 className="text-2xl font-black">
                {title}
              </h3>

              <p className="text-zinc-500 text-sm">
                SWOT Analysis
              </p>
            </div>
          </div>

          <div
            className={`
            px-3
            py-2
            rounded-full
            border
            text-xs
            font-medium
            ${current.badge}
          `}
          >
            {items.length} Insights
          </div>
        </div>

        {/* Content */}

        <div className="space-y-3">
          {items.map(
            (item, index) => (
              <div
                key={item}
                className="
                flex
                items-start
                gap-4
                rounded-2xl
                border
                border-white/10
                bg-black/20
                p-4
                "
              >
                <div
                  className="
                  h-7
                  w-7
                  rounded-full
                  bg-white/5
                  border
                  border-white/10
                  flex
                  items-center
                  justify-center
                  text-xs
                  font-bold
                  shrink-0
                  "
                >
                  {index + 1}
                </div>

                <p className="text-zinc-300 leading-relaxed">
                  {item}
                </p>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}