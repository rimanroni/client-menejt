"use server";

import { supabase } from "@/lib/supabase";

export async function createPayment(data: {
  client_id: number;
  amount: number;
  payment_method: string;
  note: string;
}) {
  const { error } = await supabase
    .from("payments")
    .insert([data]);

  if (error) {
    throw new Error(error.message);
  }

  const { data: client } = await supabase
    .from("clients")
    .select("received_amount, project_price")
    .eq("id", data.client_id)
    .single();

  if (client) {
    const newReceived =
      (client.received_amount || 0) + data.amount;

    const newDue =
      (client.project_price || 0) - newReceived;

    await supabase
      .from("clients")
      .update({
        received_amount: newReceived,
        due_amount: newDue,
      })
      .eq("id", data.client_id);
  }

  return {
    success: true,
  };
}