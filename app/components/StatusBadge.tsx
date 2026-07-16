interface Props {
  status: string;
}

export default function StatusBadge({
  status,
}: Props) {
  const colors: Record<string, string> = {
    Running: "bg-blue-600",
    Delivered: "bg-green-600",
    Cancelled: "bg-red-600",
    "Hold Project": "bg-yellow-600",
    "Starting Soon": "bg-purple-600",
    "Task Done": "bg-emerald-600",
    Replace: "bg-orange-600",
    "Content Nai": "bg-slate-600",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-sm text-white ${
        colors[status] || "bg-slate-600"
      }`}
    >
      {status}
    </span>
  );
}