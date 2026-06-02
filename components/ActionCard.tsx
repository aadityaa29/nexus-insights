import {
  StartupAction,
} from "@/src/types/scoring";

interface Props {
  action: StartupAction;
}

export default function ActionCard({
  action,
}: Props) {
  return (
    <div
      className="
      border
      border-zinc-800
      rounded-2xl
      p-5
      bg-zinc-900
    "
    >
      <h3 className="font-semibold">
        {action.title}
      </h3>

      <p className="text-zinc-400 mt-2">
        {action.reason}
      </p>
    </div>
  );
}