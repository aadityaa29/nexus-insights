"use client";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Tooltip,
} from "recharts";

import { Recommendation } from "@/src/types/recommendation";

interface Props {
  recommendations: Recommendation[];
}

export default function RecommendationChart({
  recommendations,
}: Props) {
  const counts = {
    High: 0,
    Medium: 0,
    Low: 0,
  };

  recommendations.forEach((item) => {
    counts[item.priority]++;
  });

  const data = [
    {
      name: "High",
      value: counts.High,
    },
    {
      name: "Medium",
      value: counts.Medium,
    },
    {
      name: "Low",
      value: counts.Low,
    },
  ];

  return (
    <div className="h-[350px] rounded-xl border bg-zinc-900 p-4">
      <h2 className="text-xl font-semibold mb-4">
        Recommendation Priority
      </h2>

      <ResponsiveContainer
        width="100%"
        height="100%"
      >
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
          />

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}