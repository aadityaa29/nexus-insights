import { ScoringResult } from "@/src/types/scoring";

interface Props {
  scoring: ScoringResult;
}

export default function ActionCenter({
  scoring,
}: Props) {
  return (
    <div
      className="
      bg-zinc-900
      border
      border-zinc-800
      rounded-2xl
      p-6
    "
    >
      <h2 className="text-2xl font-bold mb-4">
        Today's Actions
      </h2>

      <div className="space-y-3">
        {scoring.todaysActions.map(
          (action) => (
            <div
              key={action.title}
              className="
              border
              border-zinc-800
              rounded-xl
              p-4
            "
            >
              <h3 className="font-semibold">
                {action.title}
              </h3>

              <p className="text-zinc-400 mt-2">
                {action.reason}
              </p>
            </div>
          )
        )}
      </div>
    </div>
  );
}