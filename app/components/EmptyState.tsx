export default function EmptyState({
  title = "No Data Found",
  description = "There is nothing to show here yet.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-900 p-10 text-center">
      <h3 className="text-2xl font-bold text-white">
        {title}
      </h3>

      <p className="mt-3 text-slate-400">
        {description}
      </p>
    </div>
  );
}