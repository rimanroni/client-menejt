import Link from "next/link";

export default function DownloadInvoiceButton({
  id,
}: {
  id: string;
}) {
  return (
    <Link
      href={`/clients/${id}/invoice`}
      className="rounded-xl bg-purple-600 px-5 py-3 text-white hover:bg-purple-500"
    >
      📄 Download Invoice
    </Link>
  );
}