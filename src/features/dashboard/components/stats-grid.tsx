import DashboardStatCard from "@/components/dashboard-stat-card";

import {
  Building2,
  Trophy,
  Sparkles,
  Users,
} from "lucide-react";

interface Props {
  industry: string;
  competitors: number;
  recommendations: number;
  leads: number;
}

export default function StatsGrid({
  industry,
  competitors,
  recommendations,
  leads,
}: Props) {
  const stats = [
    {
      title: "Industry",
      value: industry,
      icon: (
        <Building2
          className="text-violet-400"
          size={20}
        />
      ),
    },
    {
      title: "Competitors",
      value: competitors,
      icon: (
        <Trophy
          className="text-cyan-400"
          size={20}
        />
      ),
    },
    {
      title: "Recommendations",
      value: recommendations,
      icon: (
        <Sparkles
          className="text-fuchsia-400"
          size={20}
        />
      ),
    },
    {
      title: "Leads",
      value: leads,
      icon: (
        <Users
          className="text-emerald-400"
          size={20}
        />
      ),
    },
  ];

  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-3xl font-black">
          Founder Intelligence
        </h2>

        <p className="text-zinc-500 mt-2">
          High-level startup metrics generated
          from your analysis.
        </p>
      </div>

      <div
        className="
        grid
        grid-cols-1
        sm:grid-cols-2
        xl:grid-cols-4
        gap-5
        "
      >
        {stats.map((stat) => (
          <DashboardStatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
          />
        ))}
      </div>
    </section>
  );
}