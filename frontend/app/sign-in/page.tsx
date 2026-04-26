export default function SignInPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl items-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid w-full gap-6 lg:grid-cols-[1fr_420px]">
        <div className="glass rounded-[32px] border border-slate-200/70 p-8 dark:border-slate-700/60">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Admin access</p>
          <h1 className="mt-3 text-4xl font-semibold">Secure operations for hotspot owners and staff.</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
            Connect this screen to JWT login from the backend auth module and issue a secure admin session cookie for the dashboard.
          </p>
        </div>
        <div className="glass rounded-[32px] border border-slate-200/70 p-8 dark:border-slate-700/60">
          <h2 className="text-3xl font-semibold">Sign in</h2>
          <div className="mt-6 space-y-4">
            <input className="w-full rounded-2xl border border-slate-200 px-4 py-3 dark:border-slate-700 dark:bg-slate-950" placeholder="owner@wifipay.app" />
            <input type="password" className="w-full rounded-2xl border border-slate-200 px-4 py-3 dark:border-slate-700 dark:bg-slate-950" placeholder="Password" />
            <button className="w-full rounded-2xl bg-slate-950 px-4 py-3 text-white dark:bg-brand-500">Connect JWT auth</button>
          </div>
        </div>
      </div>
    </main>
  );
}
