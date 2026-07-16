export default function ClientActions({
  phone,
  domain,
}: {
  phone: string;
  domain: string;
}) {
  const cleanPhone =
    phone?.replace(/\D/g, "") || "";

  const cleanDomain =
    domain?.replace(/^https?:\/\//, "") || "";

  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={`tel:${cleanPhone}`}
        className="rounded-xl bg-green-600 px-5 py-3 text-white hover:bg-green-500"
      >
        📞 Call
      </a>

      <a
        href={`https://wa.me/88${cleanPhone}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-xl bg-emerald-600 px-5 py-3 text-white hover:bg-emerald-500"
      >
        💬 WhatsApp
      </a>

      <a
        href={`https://${cleanDomain}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-xl bg-cyan-600 px-5 py-3 text-white hover:bg-cyan-500"
      >
        🌐 Open Domain
      </a>
    </div>
  );
}