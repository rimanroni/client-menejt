import Link from "next/link";

export default function ExpiringHosting({
  clients,
}: {
  clients: any[];
}) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="text-2xl font-bold text-white">
        Hosting Expiring Soon
      </h2>

      <div className="mt-6 space-y-4">
        {clients.length === 0 ? (
          <p className="text-slate-400">
            No expiring hosting found.
          </p>
        ) : (
          clients.map((client) => (
            <Link
              key={client.id}
              href={`/clients/${client.id}`}
              className="block rounded-xl bg-slate-800 p-4 hover:bg-slate-700"
            >
              <div className="font-medium text-white">
                {client.name}
              </div>

              <div className="text-sm text-slate-400">
                {client.domain}
              </div>

              <div className="mt-2 text-sm text-yellow-400">
                Expiry:
                {" "}
                {client.hosting_expiry_date}
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}