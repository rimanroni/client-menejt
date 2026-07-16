import DashboardLayout from "../components/DashboardLayout";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import DeleteClientButton from "../components/DeleteClientButton";
import StatusSelect from "../components/StatusSelect";
import ClientSearch from "../components/ClientSearch";

async function getClients(
  search?: string,
  status?: string
) {
  let query = supabase
    .from("clients")
    .select("*")
    .order("id", { ascending: false });

  if (search) {
    query = query.or(
      `name.ilike.%${search}%,domain.ilike.%${search}%,phone.ilike.%${search}%`
    );
  }

  if (status && status !== "All") {
    query = query.eq("status", status);
  }

  const { data } = await query;

  return data || [];
}

export default async function ClientsPage({
  searchParams,
}: {
  searchParams: Promise<{
    search?: string;
    status?: string;
  }>;
}) {
  const { search, status } =
    await searchParams;

  const clients = await getClients(
    search,
    status
  );

  return (
    <DashboardLayout>
      <div>
        <h1 className="text-4xl font-bold text-white">
          All Clients
        </h1>

        <p className="mt-2 text-slate-400">
          Manage all your clients and projects.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <ClientSearch />

          <form
            method="GET"
            className="flex gap-2"
          >
            <input
              type="hidden"
              name="search"
              value={search || ""}
            />

            <select
              name="status"
              defaultValue={status || "All"}
              className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white"
            >
              <option value="All">
                All Status
              </option>

              <option value="Running">
                Running
              </option>

              <option value="Delivered">
                Delivered
              </option>

              <option value="Cancelled">
                Cancelled
              </option>

              <option value="Starting Soon">
                Starting Soon
              </option>

              <option value="Task Done">
                Task Done
              </option>

              <option value="Replace">
                Replace
              </option>

              <option value="Content Nai">
                Content Nai
              </option>
            </select>

            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-4 py-3 text-white hover:bg-blue-500"
            >
              Filter
            </button>
          </form>
        </div>

        <div className="mt-8 overflow-x-auto rounded-3xl border border-slate-800 bg-slate-900">
          <table className="min-w-full">
            <thead className="border-b border-slate-800">
              <tr className="text-left text-slate-300">
                <th className="p-4">Name</th>
                <th className="p-4">Domain</th>
                <th className="p-4">Package</th>
                <th className="p-4">Price</th>
                <th className="p-4">Received</th>
                <th className="p-4">Due</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {clients.map((client: any) => (
                <tr
                  key={client.id}
                  className="border-b border-slate-800"
                >
                  <td className="p-4 font-medium text-white">
                    {client.name}
                  </td>

                  <td className="p-4 text-slate-300">
                    {client.domain}
                  </td>

                  <td className="p-4 text-slate-300">
                    {client.hosting_package}
                  </td>

                  <td className="p-4 text-green-400">
                    ৳{client.project_price}
                  </td>

                  <td className="p-4 text-blue-400">
                    ৳{client.received_amount}
                  </td>

                  <td className="p-4 text-yellow-400">
                    ৳{client.due_amount}
                  </td>

                  <td className="p-4">
                    <StatusSelect
                      id={client.id}
                      value={client.status}
                    />
                  </td>

                  <td className="p-4">
                    <div className="flex flex-wrap gap-2">
                      <Link
                        href={`/clients/${client.id}`}
                        className="rounded-lg bg-slate-700 px-3 py-2 text-sm text-white hover:bg-slate-600"
                      >
                        View
                      </Link>

                      <Link
                        href={`/clients/${client.id}/edit`}
                        className="rounded-lg bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-500"
                      >
                        Edit
                      </Link>

                      <DeleteClientButton
                        id={client.id}
                      />
                    </div>
                  </td>
                </tr>
              ))}

              {clients.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="p-10 text-center text-slate-400"
                  >
                    No clients found.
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