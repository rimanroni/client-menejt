"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "../components/DashboardLayout";
import { supabase } from "@/lib/supabase";

export default function AddClientPage() {
  const router = useRouter();

 const [form, setForm] = useState({
  name: "",
  email: "",
  phone: "",
  domain: "",
  hosting_package: "৳200",
  project_price: "",
  received_amount: "",
  status: "Running",
  delivery_date: "",
  hosting_start_date: "",
  hosting_expiry_date: "",
  notes: "",
});

 const handleChange = (
  e: React.ChangeEvent<
    HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
  >
) => {
  setForm({
    ...form,
    [e.target.name]: e.target.value,
  });
};

  const handleSubmit = async () => {
    const projectPrice = Number(form.project_price || 0);
    const receivedAmount = Number(form.received_amount || 0);
    const dueAmount = projectPrice - receivedAmount;

    const { error } = await supabase.from("clients").insert([
      {
  name: form.name,
  email: form.email,
  phone: form.phone,
  domain: form.domain,
  hosting_package: form.hosting_package,
  project_price: projectPrice,
  received_amount: receivedAmount,
  due_amount: dueAmount,
  status: form.status,
  delivery_date: form.delivery_date || null,
  hosting_start_date:
    form.hosting_start_date || null,
  hosting_expiry_date:
    form.hosting_expiry_date || null,
  notes: form.notes,
}
    ]);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Client Added Successfully!");

   setForm({
  name: "",
  email: "",
  phone: "",
  domain: "",
  hosting_package: "৳200",
  project_price: "",
  received_amount: "",
  status: "Running",
  delivery_date: "",
  hosting_start_date: "",
  hosting_expiry_date: "",
  notes: "",
});

    router.push("/clients");
    router.refresh();
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl">
        <h1 className="text-4xl font-bold text-white">
          Add New Client
        </h1>

        <p className="mt-2 text-slate-400">
          Create a new client and project.
        </p>

        <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900 p-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Customer Name
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-blue-500"
                placeholder="Rahim Hasan"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Email
              </label>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-blue-500"
                placeholder="rahim@gmail.com"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Phone Number
              </label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-blue-500"
                placeholder="017xxxxxxxx"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Domain Name
              </label>
              <input
                name="domain"
                value={form.domain}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-blue-500"
                placeholder="example.com"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Hosting Package
              </label>

              <select
                name="hosting_package"
                value={form.hosting_package}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-blue-500"
              >
                <option>৳200</option>
                <option>৳300</option>
                <option>৳500</option>
                <option>৳1000</option>
                <option>৳1500</option>
                <option>Custom</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Project Price
              </label>
              <input
                type="number"
                name="project_price"
                value={form.project_price}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-blue-500"
                placeholder="3000"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Received Amount
              </label>
              <input
                type="number"
                name="received_amount"
                value={form.received_amount}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-blue-500"
                placeholder="1500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Status
              </label>

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-blue-500"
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
            </div>

            <div>
  <label className="mb-2 block text-sm text-slate-300">
    Delivery Date
  </label>

  <input
    type="date"
    name="delivery_date"
    value={form.delivery_date}
    onChange={handleChange}
    className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-blue-500"
  />
</div>

<div>
  <label className="mb-2 block text-sm text-slate-300">
    Hosting Start Date
  </label>

  <input
    type="date"
    name="hosting_start_date"
    value={form.hosting_start_date}
    onChange={handleChange}
    className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-blue-500"
  />
</div>

<div>
  <label className="mb-2 block text-sm text-slate-300">
    Hosting Expiry Date
  </label>

  <input
    type="date"
    name="hosting_expiry_date"
    value={form.hosting_expiry_date}
    onChange={handleChange}
    className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-blue-500"
  />
</div>
          </div>

          <div className="mt-6">
            <label className="mb-2 block text-sm text-slate-300">
              Notes
            </label>

            <textarea
              rows={5}
              name="notes"
              value={form.notes}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-blue-500"
              placeholder="Client wants landing page and pixel setup..."
            />
          </div>

          <button
            onClick={handleSubmit}
            className="mt-8 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Save Client
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}