"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import { Competitor } from "@/src/types/competitor";

interface Props {
  competitors: Competitor[];
}

export default function CompetitorChart({
  competitors,
}: Props) {
  const data = competitors.map(
    (competitor) => ({
      name: competitor.name,
      strengths:
        competitor.strengths.length,
    })
  );

  return (
    <div className="h-[350px] rounded-xl border bg-zinc-900 p-4">
      <h2 className="text-xl font-semibold mb-4">
        Competitor Strengths
      </h2>

      <ResponsiveContainer
        width="100%"
        height="100%"
      >
        <BarChart data={data}>
          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Bar dataKey="strengths" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}