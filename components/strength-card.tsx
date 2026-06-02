interface Props {
  strength: string;
}

export default function StrengthCard({
  strength,
}: Props) {
  return (
    <div className="rounded-xl border bg-zinc-900 p-4">
      {strength}
    </div>
  );
}