"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Activity, ShieldCheck, Smartphone } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { packages, portalHighlights } from "@/lib/mock-data";
import { fetchTransactionStatus, initiatePayment } from "@/lib/api";

export function HotspotPortal() {
  const [selectedId, setSelectedId] = useState(packages[1].id);
  const [provider, setProvider] = useState<"mtn" | "airtel">("mtn");
  const [stage, setStage] = useState<"idle" | "processing" | "success" | "failed">("idle");
  const [phone, setPhone] = useState("");
  const [transactionReference, setTransactionReference] = useState<string | null>(null);
  const [statusLabel, setStatusLabel] = useState("Waiting for payment...");
  const selected = packages.find((item) => item.id === selectedId) ?? packages[0];

  async function handlePayment() {
    setStage("processing");
    setStatusLabel("Requesting payment prompt...");

    try {
      const result = await initiatePayment({
        phone: phone || "0772001122",
        packageId: selected.id,
        provider,
        deviceId: "dev-web-demo",
        captiveToken: "cap-web-demo"
      });
      setTransactionReference(result.transaction.reference);
    } catch (_error) {
      setStage("failed");
      setStatusLabel("Payment request failed. Please try again.");
      return;
    }
  }

  useEffect(() => {
    if (!transactionReference || stage !== "processing") {
      return;
    }

    const interval = window.setInterval(async () => {
      try {
        const result = await fetchTransactionStatus(transactionReference);
        const status = result.transaction.status;

        if (status === "pending") {
          setStatusLabel("Verifying payment...");
        } else if (status === "verifying") {
          setStatusLabel("Activating package...");
        } else if (status === "completed") {
          setStatusLabel("Connecting you...");
          window.clearInterval(interval);
          window.setTimeout(() => setStage("success"), 900);
        }
      } catch (_error) {
        window.clearInterval(interval);
        setStage("failed");
        setStatusLabel("Could not verify transaction status.");
      }
    }, 1200);

    return () => window.clearInterval(interval);
  }, [transactionReference, stage]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white dark:bg-brand-500">
            <Activity size={20} />
          </div>
          <div>
            <p className="font-semibold">WiFiPay</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">Hotspot billing and auto-connect</p>
          </div>
        </div>
        <ThemeToggle />
      </div>

      <section className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-500/10 px-4 py-2 text-sm text-brand-700 dark:text-brand-200">
            <ShieldCheck size={16} />
            Mobile money checkout with automatic hotspot activation
          </div>
          <h1 className="mt-6 text-5xl font-semibold tracking-tight">Pay for WiFi and get online in under 30 seconds.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            Customers choose a package, confirm a payment prompt, and WiFiPay handles verification, voucher activation, device binding, and hotspot authorization automatically.
          </p>
          <div className="mt-8 grid gap-3">
            {portalHighlights.map((item) => (
              <div key={item} className="glass rounded-2xl border border-slate-200/70 px-4 py-3 text-sm dark:border-slate-700/60">
                {item}
              </div>
            ))}
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {packages.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className={`rounded-[28px] border p-5 text-left transition ${
                  selectedId === item.id ? "border-brand-500 bg-brand-500 text-white" : "glass border-slate-200/70 dark:border-slate-700/60"
                }`}
              >
                <p className="text-sm uppercase tracking-[0.22em]">{item.durationLabel}</p>
                <h3 className="mt-2 text-2xl font-semibold">{item.name}</h3>
                <p className="mt-3 text-sm opacity-80">{item.description}</p>
                <p className="mt-4 text-lg font-semibold">UGX {item.price.toLocaleString()}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="glass rounded-[32px] border border-slate-200/70 p-6 shadow-xl dark:border-slate-700/60">
          {stage === "idle" ? (
            <div className="space-y-5">
              <div>
                <p className="text-sm uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">Checkout</p>
                <h2 className="mt-2 text-3xl font-semibold">Pay UGX {selected.price.toLocaleString()}</h2>
              </div>
              <input
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 dark:border-slate-700 dark:bg-slate-950"
                placeholder="07XXXXXXXX"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setProvider("mtn")}
                  className={`rounded-2xl border px-4 py-3 ${provider === "mtn" ? "border-brand-500 bg-brand-500 text-white" : "border-slate-200 dark:border-slate-700"}`}
                >
                  MTN MoMo
                </button>
                <button
                  onClick={() => setProvider("airtel")}
                  className={`rounded-2xl border px-4 py-3 ${provider === "airtel" ? "border-brand-500 bg-brand-500 text-white" : "border-slate-200 dark:border-slate-700"}`}
                >
                  Airtel Money
                </button>
              </div>
              <button
                onClick={handlePayment}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white dark:bg-brand-500"
              >
                <Smartphone size={16} />
                Request payment prompt
              </button>
            </div>
          ) : null}

          {stage === "processing" ? (
            <div className="space-y-4 py-6">
              <h2 className="text-3xl font-semibold">Connecting you...</h2>
              {["Verifying payment...", "Activating package...", "Connecting you..."].map((item, index) => (
                <div key={item} className="rounded-2xl bg-slate-950/[0.03] px-4 py-3 dark:bg-white/[0.03]">
                  {index + 1}. {item}
                </div>
              ))}
              <div className="rounded-2xl border border-brand-500/20 bg-brand-500/10 px-4 py-3 text-sm text-brand-700 dark:text-brand-200">
                {statusLabel}
              </div>
              {transactionReference ? (
                <p className="text-xs text-slate-500 dark:text-slate-400">Reference: {transactionReference}</p>
              ) : null}
            </div>
          ) : null}

          {stage === "success" ? (
            <div className="space-y-5 py-6">
              <h2 className="text-3xl font-semibold">Connected successfully</h2>
              <p className="text-slate-600 dark:text-slate-300">
                Your {selected.durationLabel.toLowerCase()} package is active and linked to this device automatically.
              </p>
              <Link href="/session" className="inline-flex rounded-2xl bg-slate-950 px-4 py-3 text-white dark:bg-brand-500">
                View session status
              </Link>
            </div>
          ) : null}

          {stage === "failed" ? (
            <div className="space-y-5 py-6">
              <h2 className="text-3xl font-semibold">Payment could not be completed</h2>
              <p className="text-slate-600 dark:text-slate-300">{statusLabel}</p>
              <button onClick={() => setStage("idle")} className="rounded-2xl bg-slate-950 px-4 py-3 text-white dark:bg-brand-500">
                Try again
              </button>
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}
