"use client";

import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function DeleteClientButton({
  id,
}: {
  id: number;
}) {
  const router = useRouter();

  async function handleDelete() {
    const ok = confirm(
      "Are you sure you want to delete this client?"
    );

    if (!ok) return;

    const text = prompt(
      'Type "DELETE" to confirm'
    );

    if (text !== "DELETE") return;

    const { error } = await supabase
      .from("clients")
      .delete()
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Client Deleted");
    router.push("/clients");
    router.refresh();
  }

  return (
    <button
      onClick={handleDelete}
      className="rounded-lg bg-red-600 px-3 py-2 text-sm text-white hover:bg-red-500"
    >
      Delete
    </button>
  );
}