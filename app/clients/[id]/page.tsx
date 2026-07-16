import DashboardLayout from "@/app/components/DashboardLayout";
import PaymentHistory from "@/app/components/PaymentHistory";
import DeliveryCountdown from "@/app/components/DeliveryCountdown";
import ClientActions from "@/app/components/ClientActions";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import DownloadInvoiceButton from "@/app/components/DownloadInvoiceButton";

async function getClient(id: string) {
  const { data } = await supabase
    .from("clients")
    .select("*")
    .eq("id", id)
    .single();

  return data;
}

async function getPayments(id: string) {
  const { data } = await supabase
    .from("payments")
    .select("*")
    .eq("client_id", id)
    .order("created_at", {
      ascending: false,
    });

  return data || [];
}

export default async function ClientPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const client = await getClient(id);
  const payments = await getPayments(id);

  if (!client) {
    return (
      <DashboardLayout>
        <h1 className="text-3xl text-white">
          Client not found
        </h1>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
  <h1 className="text-4xl font-bold text-white">
    {client.name}
  </h1>

  <p className="mt-2 text-slate-400">
    {client.domain}
  </p>

  <div className="mt-4">
    <ClientActions
      phone={client.phone}
      domain={client.domain}
    />
  </div>
</div>

          <div className="flex flex-wrap gap-3">
  <Link
    href={`/clients/${client.id}/edit`}
    className="rounded-xl bg-blue-600 px-5 py-3 text-white"
  >
    Edit Client
  </Link>

  <Link
    href="/add-payment"
    className="rounded-xl bg-emerald-600 px-5 py-3 text-white"
  >
    Add Payment
  </Link>

  <DownloadInvoiceButton
    id={client.id}
  />
</div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="mb-4 text-xl font-bold text-white">
              Client Information
            </h3>

            <div className="space-y-3 text-slate-300">
              <p>
                <b>Email:</b> {client.email}
              </p>

              <p>
                <b>Phone:</b> {client.phone}
              </p>

              <p>
                <b>Domain:</b> {client.domain}
              </p>

              <p>
                <b>Package:</b>{" "}
                {client.hosting_package}
              </p>

              <p>
                <b>Status:</b>{" "}
                {client.status}
              </p>

              <p>
                <b>Delivery:</b>{" "}
                {client.delivery_date ||
                  "Not Set"}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="mb-4 text-xl font-bold text-white">
              Billing Information
            </h3>

            <div className="space-y-3 text-slate-300">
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
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="mb-4 text-xl font-bold text-white">
              Delivery Countdown
            </h3>

            <DeliveryCountdown
              date={client.delivery_date}
            />
          </div>
        </div>

        <PaymentHistory
          payments={payments}
        />

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="mb-4 text-xl font-bold text-white">
            Notes
          </h3>

          <p className="text-slate-300 whitespace-pre-wrap">
            {client.notes ||
              "No notes available."}
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}