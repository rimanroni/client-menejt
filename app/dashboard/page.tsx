import DashboardLayout from "../components/DashboardLayout";
import StatsCard from "../components/StatsCard";
import RecentClients from "../components/RecentClients";
import UpcomingDeliveries from "../components/UpcomingDeliveries";
import ExpiringHosting from "../components/ExpiringHosting";
import { supabase } from "@/lib/supabase";

async function getDashboardData() {
  const { data: clients } = await supabase
    .from("clients")
    .select("*")
    .order("id", { ascending: false });

  const allClients = clients || [];

  const totalRevenue = allClients.reduce(
    (sum, client) => sum + (client.project_price || 0),
    0
  );

  const receivedRevenue = allClients.reduce(
    (sum, client) => sum + (client.received_amount || 0),
    0
  );

  const dueRevenue = allClients.reduce(
    (sum, client) => sum + (client.due_amount || 0),
    0
  );

  const runningProjects = allClients.filter(
    (client) => client.status === "Running"
  ).length;

  const deliveredProjects = allClients.filter(
    (client) => client.status === "Delivered"
  ).length;

  const overdueClients = allClients.filter(
    (client) => (client.due_amount || 0) > 0
  ).length;

  const recentClients = allClients.slice(0, 5);

  const upcomingDeliveries = allClients
    .filter((client) => client.delivery_date)
    .slice(0, 5);

  const expiringHosting = allClients
    .filter((client) => client.hosting_expiry_date)
    .sort(
      (a, b) =>
        new Date(a.hosting_expiry_date).getTime() -
        new Date(b.hosting_expiry_date).getTime()
    )
    .slice(0, 5);

  return {
    totalClients: allClients.length,
    totalRevenue,
    receivedRevenue,
    dueRevenue,
    runningProjects,
    deliveredProjects,
    overdueClients,
    recentClients,
    upcomingDeliveries,
    expiringHosting,
  };
}

export default async function DashboardPage() {
  const stats = await getDashboardData();

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-6xl font-bold text-white">
            Billing Dashboard
          </h1>

          <p className="mt-2 text-slate-400">
            Hosting & Agency Management
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <StatsCard
            title="Total Revenue"
            value={`৳${stats.totalRevenue}`}
            color="text-blue-400"
          />

          <StatsCard
            title="Received Revenue"
            value={`৳${stats.receivedRevenue}`}
            color="text-emerald-400"
          />

          <StatsCard
            title="Due Revenue"
            value={`৳${stats.dueRevenue}`}
            color="text-yellow-400"
          />

          <StatsCard
            title="Overdue Clients"
            value={`${stats.overdueClients}`}
            color="text-red-400"
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <StatsCard
            title="Total Clients"
            value={`${stats.totalClients}`}
            color="text-white"
          />

          <StatsCard
            title="Running Projects"
            value={`${stats.runningProjects}`}
            color="text-cyan-400"
          />

          <StatsCard
            title="Delivered Projects"
            value={`${stats.deliveredProjects}`}
            color="text-green-400"
          />

          <StatsCard
            title="Total Payments"
            value={`${stats.receivedRevenue > 0 ? 1 : 0}`}
            color="text-pink-400"
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-2">
          <RecentClients
            clients={stats.recentClients}
          />

          <UpcomingDeliveries
            clients={stats.upcomingDeliveries}
          />

          <ExpiringHosting
            clients={stats.expiringHosting}
          />

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-2xl font-bold text-white">
              Quick Overview
            </h2>

            <div className="mt-6 space-y-4 text-slate-300">
              <div className="flex justify-between">
                <span>Total Clients</span>
                <span>{stats.totalClients}</span>
              </div>

              <div className="flex justify-between">
                <span>Running Projects</span>
                <span>{stats.runningProjects}</span>
              </div>

              <div className="flex justify-between">
                <span>Delivered Projects</span>
                <span>{stats.deliveredProjects}</span>
              </div>

              <div className="flex justify-between">
                <span>Total Due</span>
                <span>৳{stats.dueRevenue}</span>
              </div>

              <div className="flex justify-between">
                <span>Total Revenue</span>
                <span>৳{stats.totalRevenue}</span>
              </div>
              <div className="flex justify-between">
  <span>Hosting Expiring</span>
  <span>
    {stats.expiringHosting.length}
  </span>
</div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}