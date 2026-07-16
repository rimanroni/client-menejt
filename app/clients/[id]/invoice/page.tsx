import DashboardLayout from "@/app/components/DashboardLayout";
import PrintButton from "@/app/components/PrintButton";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

async function getClient(id: string) {
  const { data } = await supabase
    .from("clients")
    .select("*")
    .eq("id", id)
    .single();

  return data;
}

export default async function InvoicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const client = await getClient(id);

  if (!client) {
    return (
      <DashboardLayout>
        <h1 className="text-3xl text-white">
          Invoice not found
        </h1>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="print-area mx-auto max-w-4xl rounded-3xl border border-slate-800 bg-slate-900 p-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-white">
              Invoice
            </h1>

            <p className="mt-2 text-slate-400">
              Invoice #{client.id}
            </p>

            <p className="mt-1 text-slate-500 text-sm">
              {new Date().toLocaleDateString()}
            </p>
          </div>

          <div className="no-print">
            <PrintButton />
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-slate-800 p-6">
          <h2 className="text-2xl font-bold text-white">
            Order Manager
          </h2>

          <p className="mt-2 text-slate-400">
            Agency Dashboard & Hosting Services
          </p>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold text-white">
              Client Information
            </h2>

            <div className="mt-4 space-y-3 text-slate-300">
              <p>
                <b>Name:</b> {client.name}
              </p>

              <p>
                <b>Email:</b> {client.email}
              </p>

              <p>
                <b>Phone:</b> {client.phone}
              </p>

              <p>
                <b>Domain:</b> {client.domain}
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">
              Billing Information
            </h2>

            <div className="mt-4 space-y-3 text-slate-300">
              <p>
                <b>Project Price:</b> ৳
                {client.project_price}
              </p>

              <p>
                <b>Received:</b> ৳
                {client.received_amount}
              </p>

              <p>
                <b>Due:</b> ৳
                {client.due_amount}
              </p>

              <p>
                <b>Status:</b> {client.status}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-slate-800 p-6">
          <h2 className="text-xl font-bold text-white">
            Notes
          </h2>

          <p className="mt-4 whitespace-pre-wrap text-slate-300">
            {client.notes || "No notes available."}
          </p>
        </div>

        <div className="mt-16 flex items-end justify-between">
          <div>
            <p className="text-slate-400">
              Thank you for your business ❤️
            </p>
          </div>

          <div className="text-right">
            <div className="border-t border-slate-600 pt-2 text-slate-300">
              Authorized Signature
            </div>
          </div>
        </div>

        <div className="no-print mt-10 flex gap-4">
          <Link
            href={`/clients/${client.id}`}
            className="rounded-xl bg-slate-700 px-5 py-3 text-white hover:bg-slate-600"
          >
            ← Back To Client
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
}