"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

interface Props {
  opportunities: string[];
}

export default function OpportunityChart({
  opportunities,
}: Props) {
  const data = opportunities.map(
    (opportunity, index) => ({
      name: `Opp ${index + 1}`,
      score: 100 - index * 15,
      label: opportunity,
    })
  );

  return (
    <div className="h-[350px] w-full rounded-xl border bg-zinc-900 p-4">
      <h2 className="text-xl font-semibold mb-4">
        Market Opportunities
      </h2>

      <ResponsiveContainer
        width="100%"
        height="100%"
      >
        <BarChart data={data}>
          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip
            formatter={(value) => [
              value,
              "Opportunity Score",
            ]}
            labelFormatter={(label) => {
              const item = data.find(
                (d) => d.name === label
              );

              return item?.label || label;
            }}
          />

          <Bar dataKey="score" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}