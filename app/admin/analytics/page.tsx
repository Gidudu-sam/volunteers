import { RevenueChart } from "@/components/dashboard/revenue-chart";

export default function AnalyticsPage() {
  return (
    <section className="space-y-6">
      <div className="glass rounded-[28px] border border-slate-200/70 p-6 dark:border-slate-700/60">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Analytics</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-slate-50">Revenue and usage intelligence</h1>
        <p className="mt-3 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
          Extend this section with retention cohorts, hotspot-by-hotspot performance, churn alerts, package popularity, and payout forecasting.
        </p>
      </div>
      <RevenueChart />
    </section>
  );
}
