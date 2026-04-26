import Link from "next/link";

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-100 px-4 py-6 dark:bg-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="glass rounded-[30px] border border-slate-200/70 p-6 dark:border-slate-700/60">
          <h2 className="text-2xl font-semibold">WiFiPay Admin</h2>
          <div className="mt-6 space-y-2 text-sm">
            {[
              ["/admin", "Overview"],
              ["/admin/transactions", "Transactions"],
              ["/admin/sessions", "Sessions"],
              ["/admin/packages", "Packages"],
              ["/admin/analytics", "Analytics"]
            ].map(([href, label]) => (
              <Link key={href} href={href} className="block rounded-2xl px-4 py-3 hover:bg-brand-500/10">
                {label}
              </Link>
            ))}
          </div>
        </aside>
        <main className="space-y-6">{children}</main>
      </div>
    </div>
  );
}
