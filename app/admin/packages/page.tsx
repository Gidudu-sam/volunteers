import { packages } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

export default function PackagesPage() {
  return (
    <section className="space-y-6">
      <div className="glass rounded-[28px] border border-slate-200/70 p-6 dark:border-slate-700/60">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Catalog</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-slate-50">Package management</h1>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {packages.map((item) => (
          <div key={item.id} className="glass rounded-[28px] border border-slate-200/70 p-6 dark:border-slate-700/60">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-slate-950 dark:text-slate-50">{item.name}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.description}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-semibold text-slate-950 dark:text-slate-50">{formatCurrency(item.price)}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{item.durationLabel}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
