interface Props {
  overallScore: number;
}

export default function InvestorSummaryCard({
  overallScore,
}: Props) {
  const verdict =
    overallScore > 80
      ? "High Potential"
      : overallScore > 60
      ? "Promising"
      : "Needs Validation";

  return (
    <div
      className="
      border
      border-zinc-800
      rounded-2xl
      p-8
      bg-zinc-900
    "
    >
      <h2 className="text-2xl font-bold">
        Investor Snapshot
      </h2>

      <div className="mt-5">
        <h3 className="text-6xl font-black">
          {overallScore}
        </h3>

        <p className="text-violet-400 mt-3">
          {verdict}
        </p>
      </div>
    </div>
  );
}