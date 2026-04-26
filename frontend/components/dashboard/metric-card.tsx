export function MetricCard({ label, value, change }: { label: string; value: string; change: string }) {
  return (
    <div className="glass rounded-[28px] border border-slate-200/70 p-6 dark:border-slate-700/60">
      <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-3 text-3xl font-semibold">{value}</p>
      <p className="mt-2 text-sm text-emerald-600 dark:text-emerald-300">{change}</p>
    </div>
  );
}
