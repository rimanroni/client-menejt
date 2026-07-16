"use server";

import { supabase } from "@/lib/supabase";

export async function createClient(data: {
  name: string;
  email: string;
  phone: string;
  domain: string;
  hosting_package: string;
  project_price: number;
  received_amount: number;
  due_amount: number;
  status: string;
  delivery_date: string;
  notes: string;
}) {
  const { error } = await supabase
    .from("clients")
    .insert([data]);

  if (error) {
    throw new Error(error.message);
  }

  return { success: true };
}