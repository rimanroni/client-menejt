import DashboardLayout from "../components/DashboardLayout";

export default function Payments() {
  return (
    <DashboardLayout>
      <div>
        <h1 className="text-4xl font-bold text-white">
          Payments
        </h1>

        <p className="mt-2 text-slate-400">
          Manage client payments and collections.
        </p>

        <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900 p-8">
          <h2 className="text-2xl font-semibold text-white">
            Payment System Coming Next
          </h2>

          <p className="mt-3 text-slate-400">
            Add Payment • Payment History • Due Collection
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}