"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "../components/DashboardLayout";
import { supabase } from "@/lib/supabase";

export default function AddPaymentPage() {
  const router = useRouter();

  const [clients, setClients] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    client_id: "",
    amount: "",
    payment_method: "Bkash",
    note: "",
  });

  useEffect(() => {
    loadClients();
  }, []);

  async function loadClients() {
    const { data } = await supabase
      .from("clients")
      .select("id,name,phone")
      .order("name");

    setClients(data || []);
  }

  const filteredClients = useMemo(() => {
    if (!search) return [];

    return clients.filter(
      (client) =>
        client.name
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        client.phone?.includes(search)
    );
  }, [search, clients]);

  const selectedClient = clients.find(
    (c) => c.id === Number(form.client_id)
  );

  const handleSubmit = async () => {
    if (!form.client_id) {
      alert("Select a client");
      return;
    }

    if (!form.amount) {
      alert("Enter payment amount");
      return;
    }

    const amount = Number(form.amount);

    const { error } = await supabase
      .from("payments")
      .insert([
        {
          client_id: Number(form.client_id),
          amount,
          payment_method:
            form.payment_method,
          note: form.note,
        },
      ]);

    if (error) {
      alert(error.message);
      return;
    }

    const { data: client } =
      await supabase
        .from("clients")
        .select(
          "received_amount,project_price"
        )
        .eq(
          "id",
          Number(form.client_id)
        )
        .single();

    if (client) {
      const newReceived =
        (client.received_amount || 0) +
        amount;

      const newDue =
        (client.project_price || 0) -
        newReceived;

      await supabase
        .from("clients")
        .update({
          received_amount:
            newReceived,
          due_amount: newDue,
        })
        .eq(
          "id",
          Number(form.client_id)
        );
    }

    alert("Payment Added Successfully!");

    router.push("/clients");
    router.refresh();
  };

  return (
    <DashboardLayout>
      <div>
        <h1 className="text-4xl font-bold text-white">
          Add Payment
        </h1>

        <p className="mt-2 text-slate-400">
          Record a new client payment.
        </p>

        <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900 p-8">
          <div className="space-y-6">

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Search Client
              </label>

              <input
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
                placeholder="Search by name or phone..."
                className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
              />

              {search &&
                !selectedClient && (
                  <div className="mt-2 max-h-60 overflow-auto rounded-xl border border-slate-700 bg-slate-950">
                    {filteredClients.map(
                      (client) => (
                        <button
                          key={client.id}
                          type="button"
                          onClick={() => {
                            setForm({
                              ...form,
                              client_id:
                                String(
                                  client.id
                                ),
                            });

                            setSearch(
                              `${client.name} - ${client.phone}`
                            );
                          }}
                          className="block w-full border-b border-slate-800 px-4 py-3 text-left text-white hover:bg-slate-800"
                        >
                          {client.name} -{" "}
                          {client.phone}
                        </button>
                      )
                    )}

                    {filteredClients.length ===
                      0 && (
                      <div className="p-4 text-slate-400">
                        No client found
                      </div>
                    )}
                  </div>
                )}
            </div>

            {selectedClient && (
              <div className="rounded-xl bg-slate-950 p-4">
                <p className="text-white font-semibold">
                  {
                    selectedClient.name
                  }
                </p>

                <p className="text-slate-400">
                  {
                    selectedClient.phone
                  }
                </p>
              </div>
            )}

            <div className="grid gap-6 md:grid-cols-2">
              <input
                type="number"
                placeholder="Amount"
                value={form.amount}
                onChange={(e) =>
                  setForm({
                    ...form,
                    amount:
                      e.target.value,
                  })
                }
                className="rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
              />

              <select
                value={
                  form.payment_method
                }
                onChange={(e) =>
                  setForm({
                    ...form,
                    payment_method:
                      e.target.value,
                  })
                }
                className="rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
              >
                <option>
                  Bkash
                </option>
                <option>
                  Nagad
                </option>
                <option>
                  Rocket
                </option>
                <option>
                  Bank Account
                </option>
              </select>

              <input
                placeholder="Note"
                value={form.note}
                onChange={(e) =>
                  setForm({
                    ...form,
                    note:
                      e.target.value,
                  })
                }
                className="md:col-span-2 rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
              />
            </div>

            <button
              onClick={handleSubmit}
              className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-500"
            >
              Save Payment
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}