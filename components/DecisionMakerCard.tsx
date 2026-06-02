import {
  DecisionMaker,
} from "@/src/types/decision-maker";

interface Props {
  decisionMaker: DecisionMaker;
}

export default function DecisionMakerCard({
  decisionMaker,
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
      <h3 className="text-xl font-bold">
        {decisionMaker.company}
      </h3>

      <p className="text-violet-400 mt-2">
        {decisionMaker.role}
      </p>

      <p className="text-zinc-400 mt-4">
        {decisionMaker.reason}
      </p>

      <div
        className="
        mt-5
        p-4
        rounded-xl
        bg-zinc-950
      "
      >
        <h4 className="font-semibold mb-2">
          Outreach Message
        </h4>

        <p className="text-sm text-zinc-400">
          {decisionMaker.outreachMessage}
        </p>
      </div>
    </div>
  );
}