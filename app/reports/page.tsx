import DashboardLayout from "../components/DashboardLayout";

export default function ReportsPage() {
  return (
    <DashboardLayout>
      <div>
        <h1 className="text-4xl font-bold text-white">
          Reports
        </h1>

        <p className="mt-2 text-slate-400">
          Revenue and business reports.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="text-slate-400">Monthly Revenue</h3>
            <p className="mt-3 text-3xl font-bold text-white">৳0</p>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="text-slate-400">Total Due</h3>
            <p className="mt-3 text-3xl font-bold text-yellow-400">৳0</p>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="text-slate-400">Total Clients</h3>
            <p className="mt-3 text-3xl font-bold text-blue-400">0</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}