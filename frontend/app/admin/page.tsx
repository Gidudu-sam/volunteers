import { MetricCard } from "@/components/dashboard/metric-card";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { TransactionTable } from "@/components/dashboard/transaction-table";
import { metrics } from "@/lib/mock-data";

export default function AdminPage() {
  return (
    <>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </section>
      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <RevenueChart />
        <div className="glass rounded-[28px] border border-slate-200/70 p-6 dark:border-slate-700/60">
          <p className="text-sm text-slate-500 dark:text-slate-400">Hotspot engine</p>
          <h3 className="mt-2 text-2xl font-semibold">Auto-auth pipeline</h3>
          <div className="mt-6 space-y-3">
            {["Payment verified", "Voucher activated", "MAC bound", "Hotspot authorized"].map((item) => (
              <div key={item} className="rounded-2xl bg-slate-950/[0.03] px-4 py-3 dark:bg-white/[0.03]">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
      <TransactionTable />
    </>
  );
}
