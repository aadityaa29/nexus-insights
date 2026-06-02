interface Props {
  opportunity: string;
}

export default function OpportunityCard({
  opportunity,
}: Props) {
  return (
    <div className="rounded-xl border bg-zinc-900 p-4">
      <p>{opportunity}</p>
    </div>
  );
}