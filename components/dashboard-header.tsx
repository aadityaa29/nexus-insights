interface Props {
  title: string;
}

export default function DashboardHeader({
  title,
}: Props) {
  return (
    <div>
      <h1 className="text-5xl font-bold">
        Nexus Insights
      </h1>

      <p className="text-zinc-400 mt-2">
        {title}
      </p>
    </div>
  );
}