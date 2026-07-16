"use client";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBox({
  value,
  onChange,
}: Props) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search by name, domain or phone..."
      className="w-full rounded-2xl border border-slate-700 bg-slate-900 p-3 text-white outline-none focus:border-blue-500"
    />
  );
}