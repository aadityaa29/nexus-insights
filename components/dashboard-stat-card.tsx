interface Props {
  title: string;
  value: string | number;
  description?: string;
}

export default function DashboardStatCard({
  title,
  value,
  description,
}: Props) {
  return (
    <div className="rounded-xl border bg-zinc-900 p-6">
      <p className="text-sm text-zinc-400">
        {title}
      </p>

      <h3 className="text-3xl font-bold mt-2">
        {value}
      </h3>

      {description && (
        <p className="text-sm text-zinc-500 mt-2">
          {description}
        </p>
      )}
    </div>
  );
}