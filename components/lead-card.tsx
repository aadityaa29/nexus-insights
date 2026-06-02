import {
  Globe,
  Sparkles,
  MessageSquare,
  Building2,
  ArrowUpRight,
} from "lucide-react";

import { Lead } from "@/src/types/lead";

interface Props {
  lead: Lead;
}

export default function LeadCard({
  lead,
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
        hover:border-cyan-500/40
        hover:shadow-[0_0_70px_rgba(6,182,212,0.15)]
      "
    >
      {/* Animated Glow */}
      <div
        className="
          absolute
          inset-0
          opacity-0
          group-hover:opacity-100
          transition-opacity
          duration-500
          bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.15),transparent_45%)]
        "
      />

      <div className="relative">
        {/* HEADER */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex gap-4">
            <div
              className="
                h-14
                w-14
                rounded-2xl
                bg-gradient-to-br
                from-cyan-500
                to-blue-600
                flex
                items-center
                justify-center
                text-white
                font-bold
                text-lg
                shadow-lg
              "
            >
              {lead.name.charAt(0)}
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white">
                {lead.name}
              </h3>

              <p className="text-zinc-500 text-sm">
                Potential Strategic Lead
              </p>
            </div>
          </div>

          <div
            className="
              px-4
              py-2
              rounded-full
              bg-cyan-500/10
              border
              border-cyan-500/20
              text-cyan-300
              text-xs
              font-medium
            "
          >
            Prospect
          </div>
        </div>

        {/* WEBSITE */}
        <div className="mt-5">
          <a
            href={lead.website}
            target="_blank"
            rel="noreferrer"
            className="
              inline-flex
              items-center
              gap-2
              rounded-xl
              border
              border-white/10
              bg-white/5
              px-4
              py-2
              text-sm
              text-zinc-300
              transition-all
              hover:bg-white/10
              hover:text-white
            "
          >
            <Globe size={16} />
            Visit Website
            <ArrowUpRight size={14} />
          </a>
        </div>

        {/* CATEGORY */}
        <div className="mt-5">
          <span
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-indigo-500/20
              bg-indigo-500/10
              px-4
              py-2
              text-sm
              text-indigo-300
            "
          >
            <Building2 size={14} />
            {lead.category}
          </span>
        </div>

        {/* WHY THIS LEAD */}
        <div
          className="
            mt-6
            rounded-2xl
            border
            border-cyan-500/10
            bg-cyan-500/[0.04]
            p-5
          "
        >
          <div className="flex items-center gap-2 mb-3">
            <Sparkles
              size={18}
              className="text-cyan-400"
            />

            <h4 className="font-semibold text-cyan-400">
              Why This Lead Matters
            </h4>
          </div>

          <p className="text-zinc-300 leading-relaxed">
            {lead.reason}
          </p>
        </div>

        {/* OUTREACH */}
        <div
          className="
            mt-6
            rounded-2xl
            border
            border-violet-500/20
            bg-violet-500/[0.05]
            p-5
          "
        >
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare
              size={18}
              className="text-violet-400"
            />

            <h4 className="font-semibold text-violet-400">
              AI Outreach Strategy
            </h4>
          </div>

          <div
            className="
              rounded-xl
              border
              border-white/5
              bg-black/20
              p-4
            "
          >
            <p
              className="
                text-sm
                leading-relaxed
                text-zinc-300
              "
            >
              {lead.outreachMessage}
            </p>
          </div>
        </div>

        {/* FOOTER */}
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
            <div className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-xs text-zinc-500">
              Outreach Ready
            </span>
          </div>

          <div
            className="
              text-xs
              font-medium
              text-cyan-400
            "
          >
            Nexus Intelligence
          </div>
        </div>
      </div>
    </div>
  );
}