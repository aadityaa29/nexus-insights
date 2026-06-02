import {
  FeatureComparisonResult,
} from "@/src/types/feature-comparison";

interface Props {
  comparison: FeatureComparisonResult;
}

export default function FeatureComparisonTable({
  comparison,
}: Props) {
  const competitors =
    comparison.comparison[0]?.competitors || [];

  return (
    <div className="overflow-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="border p-3">
              Feature
            </th>

            <th className="border p-3">
              Your Product
            </th>

            {competitors.map((c) => (
              <th
                key={c.competitor}
                className="border p-3"
              >
                {c.competitor}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {comparison.comparison.map(
            (row) => (
              <tr key={row.feature}>
                <td className="border p-3">
                  {row.feature}
                </td>

                <td className="border p-3 text-center">
                  {row.ourProduct
                    ? "✓"
                    : "✗"}
                </td>

                {row.competitors.map(
                  (competitor) => (
                    <td
                      key={
                        competitor.competitor
                      }
                      className="border p-3 text-center"
                    >
                      {competitor.hasFeature
                        ? "✓"
                        : "✗"}
                    </td>
                  )
                )}
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}