"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function ClientSearch() {
  const router = useRouter();
  const searchParams = useSearchParams();

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const value = e.target.value;

    if (value) {
      router.push(`/clients?search=${value}`);
    } else {
      router.push("/clients");
    }
  }

  return (
    <input
      defaultValue={searchParams.get("search") || ""}
      onChange={handleChange}
      placeholder="Search client..."
      className="mt-6 w-full rounded-2xl border border-slate-700 bg-slate-900 p-3 text-white"
    />
  );
}