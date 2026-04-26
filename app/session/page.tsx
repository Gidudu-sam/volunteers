import { activeSessions } from "@/lib/mock-data";

export default function SessionStatusPage() {
  const session = activeSessions[0];

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="glass rounded-[32px] border border-slate-200/70 p-8 dark:border-slate-700/60">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">User session</p>
        <h1 className="mt-3 text-4xl font-semibold text-slate-950 dark:text-slate-50">Connection status</h1>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-[28px] bg-brand-500/10 p-6">
            <p className="text-sm text-slate-600 dark:text-slate-300">Package</p>
            <p className="mt-2 text-2xl font-semibold text-slate-950 dark:text-slate-50">{session.packageName}</p>
          </div>
          <div className="rounded-[28px] bg-slate-950/[0.03] p-6 dark:bg-white/[0.03]">
            <p className="text-sm text-slate-600 dark:text-slate-300">Expires</p>
            <p className="mt-2 text-2xl font-semibold text-slate-950 dark:text-slate-50">{new Date(session.expiresAt).toLocaleString()}</p>
          </div>
          <div className="rounded-[28px] bg-slate-950/[0.03] p-6 dark:bg-white/[0.03]">
            <p className="text-sm text-slate-600 dark:text-slate-300">Voucher</p>
            <p className="mt-2 text-xl font-semibold text-slate-950 dark:text-slate-50">{session.voucherCode}</p>
          </div>
          <div className="rounded-[28px] bg-slate-950/[0.03] p-6 dark:bg-white/[0.03]">
            <p className="text-sm text-slate-600 dark:text-slate-300">Authorized Device</p>
            <p className="mt-2 text-xl font-semibold text-slate-950 dark:text-slate-50">{session.macAddress}</p>
          </div>
        </div>
      </div>
    </main>
  );
}
