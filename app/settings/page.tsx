import DashboardLayout from "../components/DashboardLayout";

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div>
        <h1 className="text-4xl font-bold text-white">
          Settings
        </h1>

        <p className="mt-2 text-slate-400">
          Manage your agency settings.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-xl font-semibold text-white">
              Agency Name
            </h2>

            <input
              placeholder="Friday Digital"
              className="mt-4 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
            />
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-xl font-semibold text-white">
              Currency
            </h2>

            <select className="mt-4 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-white">
              <option>BDT (৳)</option>
              <option>USD ($)</option>
            </select>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}