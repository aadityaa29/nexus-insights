"use client";

import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";

import { StartupScores } from "@/src/types/scoring";

interface Props {
  scores: StartupScores;
}

export default function StartupScoreChart({
  scores,
}: Props) {
  const data = [
    {
      metric: "Market",
      score: scores.marketOpportunity,
    },
    {
      metric: "Revenue",
      score: scores.revenuePotential,
    },
    {
      metric: "Investment",
      score: scores.investmentReadiness,
    },
    {
      metric: "Competition",
      score: 100 - scores.competitionRisk,
    },
    {
      metric: "Execution",
      score: 100 - scores.executionDifficulty,
    },
  ];

  return (
    <div className="h-[400px] bg-zinc-900 rounded-2xl p-6">
      <h2 className="text-2xl font-bold mb-4">
        Startup Health
      </h2>

      <ResponsiveContainer>
        <RadarChart data={data}>
          <PolarGrid />

          <PolarAngleAxis dataKey="metric" />

          <Radar
            dataKey="score"
            fillOpacity={0.6}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}