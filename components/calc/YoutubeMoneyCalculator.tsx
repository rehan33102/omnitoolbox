"use client";

import { useMemo } from "react";
import { PlayCircle, TrendingUp, Wallet } from "lucide-react";
import Card from "@/components/ui/Card";
import { usePersistentState } from "@/hooks/usePersistentState";

const CURRENCIES: Record<string, { symbol: string; rate: number; label: string }> = {
  USD: { symbol: "$", rate: 1, label: "USD — US Dollar" },
  PKR: { symbol: "Rs ", rate: 280, label: "PKR — Pakistani Rupee" },
  EUR: { symbol: "€", rate: 0.92, label: "EUR — Euro" },
  GBP: { symbol: "£", rate: 0.79, label: "GBP — British Pound" },
  INR: { symbol: "₹", rate: 83, label: "INR — Indian Rupee" },
};

const PRESETS = [
  { label: "Low RPM", rpm: 1, note: "Mostly South-Asia audience" },
  { label: "Mid RPM", rpm: 2.5, note: "Mixed global audience" },
  { label: "High RPM", rpm: 8, note: "US / Europe, finance & tech" },
];

export default function YoutubeMoneyCalculator() {
  const [views, setViews] = usePersistentState("otb-yt-views", "100000");
  const [rpm, setRpm] = usePersistentState("otb-yt-rpm", "2.5");
  const [currency, setCurrency] = usePersistentState("otb-yt-currency", "USD");

  const cur = CURRENCIES[currency] ?? CURRENCIES.USD;
  const viewsNum = Number(String(views).replace(/[^0-9.]/g,""));
  const v = Math.max(0, viewsNum || 0);
  const viewsError = views.trim()==="" ? "Enter monthly views." : (!isFinite(viewsNum)||viewsNum<0 ? "Views must be 0 or more." : "");
  const rpmError = rpm.trim()==="" ? "Enter RPM." : (Number(rpm)<0||!isFinite(Number(rpm)) ? "RPM must be 0 or more." : "");
  const r = Math.max(0, Number(rpm) || 0);

  const calc = useMemo(() => {
    const monthlyUsd = (v / 1000) * r;
    return {
      monthly: monthlyUsd * cur.rate,
      yearly: monthlyUsd * 12 * cur.rate,
      perDay: (monthlyUsd / 30) * cur.rate,
      perVideo100k: (100000 / 1000) * r * cur.rate,
    };
  }, [v, r, cur.rate]);

  const fmt = (n: number) =>
    cur.symbol + n.toLocaleString(undefined, { maximumFractionDigits: n < 100 ? 2 : 0 });

  const stat = (label: string, value: string) => (
    <div className="glass rounded-xl px-4 py-3 text-center">
      <p className="font-mono tabular-nums text-xl font-bold text-zinc-900 dark:text-white">{value}</p>
      <p className="text-[11px] text-zinc-500 mt-0.5">{label}</p>
    </div>
  );

  return (
    <div className="grid lg:grid-cols-2 gap-5">
      <Card className="space-y-5">
        <div className="flex items-center gap-2">
          <PlayCircle size={18} className="text-brand-700 dark:text-brand-400" />
          <h3 className="font-semibold">Your channel numbers</h3>
        </div>

        <label className="block">
          <span className="text-sm text-zinc-600 dark:text-zinc-400">Monthly views</span>
          <input
            type="text" inputMode="numeric" value={views===""?"":Number(String(views).replace(/[^0-9]/g,"")||0).toLocaleString()}
            onChange={(e) => setViews(e.target.value.replace(/[^0-9]/g,""))}
            className="mt-1.5 w-full glass rounded-xl px-4 py-3.5 text-lg outline-none focus:border-brand-500/60"
            placeholder="100,000" aria-invalid={!!viewsError}
          />
        {viewsError && <span className="block text-sm text-red-500 mt-1">{viewsError}</span>}</label>

        <div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-600 dark:text-zinc-400">RPM (revenue per 1,000 views, USD)</span>
            <input
              type="number" min={0} step={0.1} value={rpm}
              onChange={(e) => setRpm(e.target.value)}
              className="w-24 glass rounded-lg px-3 py-1.5 text-right font-mono outline-none focus:border-brand-500/60"
            />
          </div>
          <input
            type="range" min={0.2} max={20} step={0.1} value={Math.min(20, r || 0.2)}
            onChange={(e) => setRpm(e.target.value)}
            className="w-full mt-3 accent-emerald-500" aria-invalid={!!rpmError}
          />
          {rpmError && <p className="text-sm text-red-500 mt-1">{rpmError}</p>}<div className="grid grid-cols-3 gap-2 mt-3">
            {PRESETS.map((p) => (
              <button
                key={p.label} type="button" onClick={() => setRpm(String(p.rpm))}
                className={`glass rounded-xl px-3 py-2.5 text-left transition hover:border-brand-500/50 ${r === p.rpm ? "border-brand-500/70" : ""}`}
              >
                <span className="block text-sm font-semibold">{p.label} · ${p.rpm}</span>
                <span className="block text-[11px] text-zinc-500 mt-0.5">{p.note}</span>
              </button>
            ))}
          </div>
        </div>

        <label className="block">
          <span className="text-sm text-zinc-600 dark:text-zinc-400">Show earnings in</span>
          <select
            value={currency} onChange={(e) => setCurrency(e.target.value)}
            className="mt-1.5 w-full glass rounded-xl px-4 py-3.5 outline-none focus:border-brand-500/60 bg-transparent"
          >
            {Object.entries(CURRENCIES).map(([code, c]) => (
              <option key={code} value={code}>{c.label}</option>
            ))}
          </select>
        </label>
        <p className="text-[11px] text-zinc-500">
          Estimate only — actual revenue depends on audience country, niche, season and monetization status. Currency conversion uses approximate rates.
        </p>
      </Card>

      <div className="space-y-5">
        <Card>
          <div className="flex items-center gap-2 mb-3">
            <Wallet size={18} className="text-accent-600 dark:text-accent-400" />
            <h3 className="font-semibold">Estimated earnings</h3>
          </div>
          <div className="glass rounded-2xl p-5 text-center bg-gradient-to-b from-brand-600/10 to-transparent mb-3">
            <p className="text-xs text-zinc-600 dark:text-zinc-400 uppercase tracking-widest mb-2">Per month</p>
            <p className="font-display text-4xl font-extrabold text-gradient">{fmt(calc.monthly)}</p>
            <p className="text-xs text-zinc-500 mt-2">
              {v.toLocaleString()} views ÷ 1,000 × ${r} RPM
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {stat("Per day", fmt(calc.perDay))}
            {stat("Per year", fmt(calc.yearly))}
            {stat("Per 100K views", fmt(calc.perVideo100k))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp size={18} className="text-brand-700 dark:text-brand-400" />
            <h3 className="font-semibold">RPM scenarios for your views</h3>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-zinc-500 text-xs uppercase tracking-wide">
                <th className="py-2 font-medium">Scenario</th>
                <th className="py-2 font-medium">RPM</th>
                <th className="py-2 font-medium text-right">Monthly</th>
                <th className="py-2 font-medium text-right">Yearly</th>
              </tr>
            </thead>
            <tbody>
              {PRESETS.map((p) => {
                const m = (v / 1000) * p.rpm * cur.rate;
                return (
                  <tr key={p.label} className="border-t border-black/5 dark:border-white/10">
                    <td className="py-2.5 font-medium">{p.label}</td>
                    <td className="py-2.5 font-mono">${p.rpm}</td>
                    <td className="py-2.5 text-right font-mono">{fmt(m)}</td>
                    <td className="py-2.5 text-right font-mono">{fmt(m * 12)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="text-[11px] text-zinc-500 mt-3">
            RPM is what you actually keep per 1,000 views after YouTube&apos;s share — it is already net, unlike CPM which is what advertisers pay.
          </p>
        </Card>
      </div>
    </div>
  );
}
