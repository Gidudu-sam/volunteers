export default function SessionPage() {
  return (
    <main className="mx-auto min-h-screen max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="glass rounded-[32px] border border-slate-200/70 p-8 dark:border-slate-700/60">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Session status</p>
        <h1 className="mt-2 text-4xl font-semibold">You are connected</h1>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Card title="Package" value="Full Day" />
          <Card title="Status" value="Active" />
          <Card title="Device" value="98:4F:EE:88:91:02" />
          <Card title="Expires" value="26 Apr 2026, 10:20 PM" />
        </div>
      </div>
    </main>
  );
}

function Card({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-[28px] bg-slate-950/[0.03] p-6 dark:bg-white/[0.03]">
      <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
      <p className="mt-2 text-xl font-semibold">{value}</p>
    </div>
  );
}
