import DashboardLayout from "@/app/components/DashboardLayout";

export default async function PaymentDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <DashboardLayout>
      <div>
        <h1 className="text-4xl font-bold text-white">
          Payment History
        </h1>

        <p className="mt-2 text-slate-400">
          Client ID: {id}
        </p>

        <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900 p-8">
          <h2 className="text-2xl font-semibold text-white">
            No payments found
          </h2>

          <p className="mt-3 text-slate-400">
            Payment system will be connected next.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}