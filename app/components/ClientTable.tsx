import Link from "next/link";
import StatusBadge from "./StatusBadge";

export default function ClientTable({
  clients,
}: {
  clients: any[];
}) {
  return (
    <div className="overflow-x-auto rounded-3xl border border-slate-800 bg-slate-900">
      <table className="min-w-full">
        <thead className="border-b border-slate-800">
          <tr className="text-left text-slate-300">
            <th className="p-4">Name</th>
            <th className="p-4">Domain</th>
            <th className="p-4">Price</th>
            <th className="p-4">Due</th>
            <th className="p-4">Status</th>
            <th className="p-4">Actions</th>
          </tr>
        </thead>

        <tbody>
          {clients.map((client) => (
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

              <td className="p-4 text-green-400">
                ৳{client.project_price}
              </td>

              <td className="p-4 text-yellow-400">
                ৳{client.due_amount}
              </td>

              <td className="p-4">
                <StatusBadge
                  status={client.status}
                />
              </td>

              <td className="p-4">
                <div className="flex gap-2">
                  <Link
                    href={`/clients/${client.id}`}
                    className="rounded-lg bg-slate-700 px-3 py-2 text-sm text-white"
                  >
                    View
                  </Link>

                  <Link
                    href={`/clients/${client.id}/edit`}
                    className="rounded-lg bg-blue-600 px-3 py-2 text-sm text-white"
                  >
                    Edit
                  </Link>
                </div>
              </td>
            </tr>
          ))}

          {clients.length === 0 && (
            <tr>
              <td
                colSpan={6}
                className="p-10 text-center text-slate-400"
              >
                No clients found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}