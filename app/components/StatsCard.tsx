interface Props {
  title: string;
  value: string;
  color?: string;
}

export default function StatsCard({
  title,
  value,
  color = "text-blue-400",
}: Props) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
      <p className="text-slate-400 text-sm">{title}</p>

      <h2 className={`mt-3 text-5xl font-bold ${color}`}>
        {value}
      </h2>
    </div>
  );
}