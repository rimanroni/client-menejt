"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/app/components/DashboardLayout";
import { supabase } from "@/lib/supabase";
import { useParams, useRouter } from "next/navigation";

export default function EditClientPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    domain: "",
    hosting_package: "",
    project_price: "",
    received_amount: "",
    status: "",
    delivery_date: "",
    notes: "",
  });

  useEffect(() => {
    loadClient();
  }, []);

  async function loadClient() {
    const { data } = await supabase
      .from("clients")
      .select("*")
      .eq("id", id)
      .single();

    if (!data) return;

    setForm({
      name: data.name || "",
      email: data.email || "",
      phone: data.phone || "",
      domain: data.domain || "",
      hosting_package: data.hosting_package || "",
      project_price: String(data.project_price || ""),
      received_amount: String(data.received_amount || ""),
      status: data.status || "Running",
      delivery_date: data.delivery_date || "",
      notes: data.notes || "",
    });

    setLoading(false);
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleUpdate() {
    const projectPrice = Number(form.project_price || 0);
    const received = Number(form.received_amount || 0);

    const due = projectPrice - received;

    const { error } = await supabase
      .from("clients")
      .update({
        name: form.name,
        email: form.email,
        phone: form.phone,
        domain: form.domain,
        hosting_package: form.hosting_package,
        project_price: projectPrice,
        received_amount: received,
        due_amount: due,
        status: form.status,
        delivery_date: form.delivery_date || null,
        notes: form.notes,
      })
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Client Updated Successfully");
    router.push(`/clients/${id}`);
  }

  if (loading) {
    return (
      <DashboardLayout>
        <div className="text-white">Loading...</div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-5xl">
        <h1 className="text-4xl font-bold text-white">
          Edit Client
        </h1>

        <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900 p-8">
          <div className="grid gap-6 md:grid-cols-2">

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Customer Name"
              className="rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
            />

            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              className="rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
            />

            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone"
              className="rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
            />

            <input
              name="domain"
              value={form.domain}
              onChange={handleChange}
              placeholder="Domain"
              className="rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
            />

            <input
              name="hosting_package"
              value={form.hosting_package}
              onChange={handleChange}
              placeholder="Hosting Package"
              className="rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
            />

            <input
              type="number"
              name="project_price"
              value={form.project_price}
              onChange={handleChange}
              placeholder="Project Price"
              className="rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
            />

            <input
              type="number"
              name="received_amount"
              value={form.received_amount}
              onChange={handleChange}
              placeholder="Received Amount"
              className="rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
            />

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
            >
              <option>Running</option>
              <option>Delivered</option>
              <option>Cancelled</option>
              <option>Hold Project</option>
              <option>Starting Soon</option>
              <option>Task Done</option>
              <option>Replace</option>
              <option>Content Nai</option>
            </select>

            <input
              type="date"
              name="delivery_date"
              value={form.delivery_date}
              onChange={handleChange}
              className="rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
            />
          </div>

          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            rows={5}
            placeholder="Notes..."
            className="mt-6 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
          />

          <button
            onClick={handleUpdate}
            className="mt-8 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white"
          >
            Update Client
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}