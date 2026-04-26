import { packages } from "@/lib/mock-data";

export default function PackagesPage() {
  return (
    <section className="grid gap-4 lg:grid-cols-2">
      {packages.map((item) => (
        <div key={item.id} className="glass rounded-[28px] border border-slate-200/70 p-6 dark:border-slate-700/60">
          <h3 className="text-xl font-semibold">{item.name}</h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.description}</p>
          <p className="mt-4 text-sm text-brand-700 dark:text-brand-300">
            UGX {item.price.toLocaleString()} • {item.durationLabel}
          </p>
        </div>
      ))}
    </section>
  );
}
