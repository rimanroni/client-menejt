import Link from "next/link";

export default function RecentClients({
  clients,
}: {
  clients: any[];
}) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="text-2xl font-bold text-white">
        Recent Clients
      </h2>

      <div className="mt-6 space-y-4">
        {clients.length === 0 ? (
          <p className="text-slate-400">
            No clients found.
          </p>
        ) : (
          clients.map((client) => (
            <Link
              key={client.id}
              href={`/clients/${client.id}`}
              className="block rounded-xl border border-slate-800 p-4 hover:bg-slate-800"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">
                    {client.name}
                  </p>

                  <p className="text-sm text-slate-400">
                    {client.domain}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-green-400">
                    ৳{client.project_price}
                  </p>

                  <p className="text-xs text-slate-500">
                    {client.status}
                  </p>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}