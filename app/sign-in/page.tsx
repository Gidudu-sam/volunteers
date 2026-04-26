import Link from "next/link";

export default function SignInPage({
  searchParams
}: {
  searchParams: Promise<{ redirectTo?: string }>;
}) {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl items-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid w-full gap-6 lg:grid-cols-[1fr_440px]">
        <div className="glass rounded-[32px] border border-slate-200/70 p-8 dark:border-slate-700/60">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Admin Access</p>
          <h1 className="mt-3 text-4xl font-semibold text-slate-950 dark:text-slate-50">Secure hotspot operations for owners and staff.</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
            Connect this page to Supabase Auth or SSO, then mint the `wifipay_admin_session` cookie after login. Role-based routing can differentiate owner and staff capabilities across billing, reporting, and support tools.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[28px] bg-brand-500/10 p-5">
              <p className="font-semibold text-slate-950 dark:text-slate-50">Owner</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Manage pricing, payouts, staff, integrations, and global reporting.</p>
            </div>
            <div className="rounded-[28px] bg-slate-950/[0.03] p-5 dark:bg-white/[0.03]">
              <p className="font-semibold text-slate-950 dark:text-slate-50">Staff</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Monitor sessions, retry failed payments, support customers, and review transactions.</p>
            </div>
          </div>
        </div>

        <SignInCard searchParams={searchParams} />
      </div>
    </main>
  );
}

async function SignInCard({ searchParams }: { searchParams: Promise<{ redirectTo?: string }> }) {
  const resolved = await searchParams;
  const redirectTo = resolved.redirectTo ?? "/admin";

  return (
    <div className="glass rounded-[32px] border border-slate-200/70 p-8 shadow-xl dark:border-slate-700/60">
      <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Sign in</p>
      <h2 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-slate-50">Admin login scaffold</h2>
      <form className="mt-8 space-y-4">
        <input
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          placeholder="owner@wifipay.app"
        />
        <input
          type="password"
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-950 outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          placeholder="Password"
        />
        <button
          type="button"
          className="w-full rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-600 dark:bg-brand-500"
        >
          Connect Supabase Auth
        </button>
      </form>
      <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
        Redirect target: <span className="font-medium text-slate-950 dark:text-slate-50">{redirectTo}</span>
      </p>
      <Link href="/" className="mt-6 inline-flex text-sm font-medium text-brand-700 dark:text-brand-300">
        Return to hotspot portal
      </Link>
    </div>
  );
}
