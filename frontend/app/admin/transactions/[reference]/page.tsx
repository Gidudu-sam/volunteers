type TransactionDetailPageProps = {
  params: Promise<{ reference: string }>;
};

export default async function TransactionDetailPage({ params }: TransactionDetailPageProps) {
  const { reference } = await params;

  return (
    <section className="glass rounded-[28px] border border-slate-200/70 p-6 dark:border-slate-700/60">
      <p className="text-sm uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Transaction tracking</p>
      <h1 className="mt-2 text-3xl font-semibold">Reference {reference}</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Info label="Lifecycle" value="Pending -> Verifying -> Completed" />
        <Info label="Activation" value="Auto connection simulation enabled" />
        <Info label="Provider" value="Mobile money mock gateway" />
        <Info label="Next step" value="Wire to persistent PostgreSQL records" />
      </div>
    </section>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-slate-950/[0.03] p-4 dark:bg-white/[0.03]">
      <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-2 font-semibold">{value}</p>
    </div>
  );
}
