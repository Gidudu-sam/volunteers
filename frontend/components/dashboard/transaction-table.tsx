import Link from "next/link";
import { transactions } from "@/lib/mock-data";

export function TransactionTable() {
  return (
    <div className="glass overflow-hidden rounded-[28px] border border-slate-200/70 dark:border-slate-700/60">
      <div className="border-b border-slate-200/70 px-6 py-5 dark:border-slate-700/60">
        <h3 className="text-xl font-semibold">Transactions</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-950/[0.03] dark:bg-white/[0.02]">
            <tr>
              <th className="px-6 py-4">Reference</th>
              <th className="px-6 py-4">Phone</th>
              <th className="px-6 py-4">Package</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id} className="border-t border-slate-200/70 dark:border-slate-700/60">
                <td className="px-6 py-4">{transaction.reference}</td>
                <td className="px-6 py-4">{transaction.phone}</td>
                <td className="px-6 py-4">{transaction.packageName}</td>
                <td className="px-6 py-4">UGX {transaction.amount.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="capitalize">{transaction.status}</span>
                    <Link href={`/admin/transactions/${transaction.reference}`} className="text-xs font-medium text-brand-700 dark:text-brand-300">
                      Track
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
