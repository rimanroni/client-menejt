import DashboardLayout from "../components/DashboardLayout";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

async function getClients() {
  const { data } = await supabase
    .from("clients")
    .select("*")
    .not("hosting_expiry_date", "is", null)
    .order("hosting_expiry_date", {
      ascending: true,
    });

  return data || [];
}

export default async function HostingRenewalsPage() {
  const clients = await getClients();

  return (
    <DashboardLayout>
      <div>
        <h1 className="text-4xl font-bold text-white">
          Hosting Renewals
        </h1>

        <p className="mt-2 text-slate-400">
          Upcoming hosting expiry list.
        </p>

        <div className="mt-8 overflow-x-auto rounded-3xl border border-slate-800 bg-slate-900">
          <table className="min-w-full">
            <thead className="border-b border-slate-800">
              <tr className="text-left text-slate-300">
                <th className="p-4">Client</th>
                <th className="p-4">Domain</th>
                <th className="p-4">Phone</th>
                <th className="p-4">Expiry Date</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {clients.map((client: any) => (
                <tr
                  key={client.id}
                  className="border-b border-slate-800"
                >
                  <td className="p-4 text-white">
                    {client.name}
                  </td>

                  <td className="p-4 text-slate-300">
                    {client.domain}
                  </td>

                  <td className="p-4 text-slate-300">
                    {client.phone}
                  </td>

                  <td className="p-4 text-yellow-400">
                    {client.hosting_expiry_date}
                  </td>

                  <td className="p-4">
                    <div className="flex gap-2">
                      <Link
                        href={`/clients/${client.id}`}
                        className="rounded-lg bg-blue-600 px-3 py-2 text-sm text-white"
                      >
                        View
                      </Link>

                      <a
                        href={`https://wa.me/88${client.phone?.replace(
                          /\D/g,
                          ""
                        )}?text=Assalamu Alaikum, your hosting for ${client.domain} is about to expire. Please renew it.`}
                        target="_blank"
                        className="rounded-lg bg-green-600 px-3 py-2 text-sm text-white"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </td>
                </tr>
              ))}

              {clients.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="p-10 text-center text-slate-400"
                  >
                    No hosting renewals found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}