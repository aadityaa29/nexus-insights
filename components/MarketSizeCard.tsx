import { MarketSize } from "@/src/types/market-size";

import {
  Globe2,
  Target,
  TrendingUp,
  PieChart,
} from "lucide-react";

interface Props {
  market: MarketSize;
}

export default function MarketSizeCard({
  market,
}: Props) {
  return (
    <section
      className="
      relative
      overflow-hidden
      rounded-[32px]
      border
      border-white/10
      bg-white/[0.03]
      backdrop-blur-xl
      p-8
      "
    >
      {/* Glow */}

      <div
        className="
        absolute
        inset-0
        bg-gradient-to-br
        from-violet-500/10
        via-transparent
        to-cyan-500/10
        "
      />

      <div className="relative z-10">

        {/* Header */}

        <div className="flex items-center gap-4 mb-8">
          <div
            className="
            h-14
            w-14
            rounded-2xl
            bg-violet-500/15
            border
            border-violet-500/20
            flex
            items-center
            justify-center
            "
          >
            <PieChart
              size={24}
              className="text-violet-400"
            />
          </div>

          <div>
            <h3 className="text-3xl font-black">
              Market Intelligence
            </h3>

            <p className="text-zinc-500">
              Total addressable market analysis
            </p>
          </div>
        </div>

        {/* Metrics */}

        <div className="grid md:grid-cols-3 gap-5">

          {/* TAM */}

          <div
            className="
            rounded-3xl
            border
            border-violet-500/20
            bg-violet-500/10
            p-6
            "
          >
            <div className="flex items-center gap-2 mb-4">
              <Globe2
                size={18}
                className="text-violet-400"
              />

              <span className="text-sm text-violet-300 uppercase tracking-wider">
                TAM
              </span>
            </div>

            <h4 className="text-3xl font-black">
              {market.tam}
            </h4>

            <p className="text-zinc-400 text-sm mt-2">
              Total Addressable Market
            </p>
          </div>

          {/* SAM */}

          <div
            className="
            rounded-3xl
            border
            border-cyan-500/20
            bg-cyan-500/10
            p-6
            "
          >
            <div className="flex items-center gap-2 mb-4">
              <Target
                size={18}
                className="text-cyan-400"
              />

              <span className="text-sm text-cyan-300 uppercase tracking-wider">
                SAM
              </span>
            </div>

            <h4 className="text-3xl font-black">
              {market.sam}
            </h4>

            <p className="text-zinc-400 text-sm mt-2">
              Serviceable Available Market
            </p>
          </div>

          {/* SOM */}

          <div
            className="
            rounded-3xl
            border
            border-emerald-500/20
            bg-emerald-500/10
            p-6
            "
          >
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp
                size={18}
                className="text-emerald-400"
              />

              <span className="text-sm text-emerald-300 uppercase tracking-wider">
                SOM
              </span>
            </div>

            <h4 className="text-3xl font-black">
              {market.som}
            </h4>

            <p className="text-zinc-400 text-sm mt-2">
              Serviceable Obtainable Market
            </p>
          </div>
        </div>

        {/* AI Analysis */}

        <div
          className="
          mt-8
          rounded-3xl
          border
          border-white/10
          bg-black/20
          p-6
          "
        >
          <div className="flex items-center gap-3 mb-4">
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
              <PieChart
                size={18}
                className="text-violet-400"
              />
            </div>

            <h4 className="font-bold text-lg">
              Market Analysis
            </h4>
          </div>

          <p className="text-zinc-300 leading-relaxed">
            {market.explanation}
          </p>
        </div>
      </div>
    </section>
  );
}