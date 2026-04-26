import { TransactionTable } from "@/components/dashboard/transaction-table";

export default function TransactionsPage() {
  return (
    <section className="space-y-6">
      <div className="glass rounded-[28px] border border-slate-200/70 p-6 dark:border-slate-700/60">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Payments</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-slate-50">Transaction management</h1>
        <p className="mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
          Search, export, reconcile payment state, inspect customer phones, and track gateway verification results.
        </p>
      </div>
      <TransactionTable />
    </section>
  );
}
