import { MetricCard } from "@/components/dashboard/metric-card";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { TransactionTable } from "@/components/dashboard/transaction-table";
import { activeSessions, dashboardMetrics } from "@/lib/mock-data";

export default function AdminDashboardPage() {
  return (
    <>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {dashboardMetrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <RevenueChart />
        <div className="glass rounded-[28px] border border-slate-200/70 p-6 dark:border-slate-700/60">
          <p className="text-sm text-slate-500 dark:text-slate-400">Live hotspot activity</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-950 dark:text-slate-50">Current sessions</h3>
          <div className="mt-6 space-y-4">
            {activeSessions.map((session) => (
              <div key={session.id} className="rounded-3xl bg-slate-950/[0.03] p-4 dark:bg-white/[0.03]">
                <p className="font-medium text-slate-950 dark:text-slate-50">{session.phone}</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{session.packageName}</p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Expires {new Date(session.expiresAt).toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TransactionTable />
    </>
  );
}
