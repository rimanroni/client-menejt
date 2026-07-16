"use client";

import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

const statuses = [
  "Running",
  "Delivered",
  "Cancelled",
  "Hold Project",
  "Starting Soon",
  "Task Done",
  "Replace",
  "Content Nai",
];

export default function StatusSelect({
  id,
  value,
}: {
  id: number;
  value: string;
}) {
  const router = useRouter();

  async function handleChange(
    e: React.ChangeEvent<HTMLSelectElement>
  ) {
    const status = e.target.value;

    const { error } = await supabase
      .from("clients")
      .update({ status })
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    router.refresh();
  }

  return (
    <select
      value={value}
      onChange={handleChange}
      className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
    >
      {statuses.map((status) => (
        <option key={status} value={status}>
          {status}
        </option>
      ))}
    </select>
  );
}