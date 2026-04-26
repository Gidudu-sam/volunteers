import { sessions } from "@/lib/mock-data";

export default function SessionsPage() {
  return (
    <section className="space-y-4">
      {sessions.map((session) => (
        <div key={session.id} className="glass rounded-[28px] border border-slate-200/70 p-6 dark:border-slate-700/60">
          <div className="grid gap-4 md:grid-cols-4">
            <Item label="Phone" value={session.phone} />
            <Item label="Package" value={session.packageName} />
            <Item label="Voucher" value={session.voucherCode} />
            <Item label="Device" value={session.macAddress} />
          </div>
        </div>
      ))}
    </section>
  );
}

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 font-semibold">{value}</p>
    </div>
  );
}
