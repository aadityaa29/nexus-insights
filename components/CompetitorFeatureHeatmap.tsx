import { Competitor }
from "@/src/types/competitor";

interface Props {
  competitors: Competitor[];
}

export default function CompetitorFeatureHeatmap({
  competitors,
}: Props) {
  return (
    <div className="overflow-auto">
      <table className="w-full">
        <thead>
          <tr>
            <th>Competitor</th>

            <th>Features Found</th>
          </tr>
        </thead>

        <tbody>
          {competitors.map(
            (competitor) => (
              <tr
                key={competitor.name}
              >
                <td>
                  {competitor.name}
                </td>

                <td>
                  {
                    competitor.features
                      .length
                  }
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}