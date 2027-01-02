"use client";

import { useEffect, useState } from "react";
import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const { ref, visible } = useReveal<HTMLSpanElement>();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!visible || to === 0) return;
    const start = performance.now();
    const dur = 1600;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, to]);

  return <span ref={ref}>{to>0?val.toLocaleString()+suffix:"—"}</span>;
}

export default function UsageCounter({ toolCount }: { toolCount: number }) {
  const [uses, setUses] = useState(0);
  const { ref, visible } = useReveal<HTMLDivElement>();

  useEffect(() => {
    fetch("/api/stats/public")
      .then((r) => r.json())
      .then((j) => setUses(j.totalUses ?? 0))
      .catch(() => {});
    const id = setInterval(() => {
      fetch("/api/stats/public").then((r) => r.json()).then((j) => setUses(j.totalUses ?? 0)).catch(() => {});
    }, 60000);
    return () => clearInterval(id);
  }, []);

  const stats = [
    { value: <CountUp to={toolCount} suffix="+" />, label: "Tools" },
    { value: <CountUp to={uses} suffix="+" />, label: "Tool uses tracked" },
  ];

  return (
    <section className="container">
      <div
        ref={ref}
        className={cn(
          "reveal-scale relative overflow-hidden rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-ink-900",
          visible && "is-visible"
        )}
      >
        {/* warm glow accents */}
        <div className="absolute -top-20 left-1/4 h-56 w-56 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(255,122,26,0.30) 0%, rgba(255,122,26,0.13) 45%, transparent 70%)" }} aria-hidden />
        <div className="absolute -bottom-20 right-1/4 h-56 w-56 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(255,45,120,0.26) 0%, rgba(255,45,120,0.11) 45%, transparent 70%)" }} aria-hidden />
        <div className="relative grid grid-cols-2 divide-x divide-y md:divide-y-0 divide-black/5 dark:divide-white/5">
          {stats.map((s) => (
            <div key={s.label} className="p-6 md:p-8 text-center">
              <p className="font-condensed text-4xl md:text-5xl text-gradient-warm tracking-tight">{s.value}</p>
              <p className="text-[11px] text-zinc-500 mt-2 uppercase tracking-[0.25em]">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
