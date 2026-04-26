import { activeSessions } from "@/lib/mock-data";

export default function SessionsPage() {
  return (
    <section className="space-y-6">
      <div className="glass rounded-[28px] border border-slate-200/70 p-6 dark:border-slate-700/60">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Vouchers and sessions</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-slate-50">Active device sessions</h1>
      </div>
      <div className="grid gap-4">
        {activeSessions.map((session) => (
          <div key={session.id} className="glass rounded-[28px] border border-slate-200/70 p-6 dark:border-slate-700/60">
            <div className="grid gap-4 md:grid-cols-4">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Phone</p>
                <p className="mt-1 font-semibold text-slate-950 dark:text-slate-50">{session.phone}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Package</p>
                <p className="mt-1 font-semibold text-slate-950 dark:text-slate-50">{session.packageName}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">MAC Address</p>
                <p className="mt-1 font-semibold text-slate-950 dark:text-slate-50">{session.macAddress}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Voucher</p>
                <p className="mt-1 font-semibold text-slate-950 dark:text-slate-50">{session.voucherCode}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
