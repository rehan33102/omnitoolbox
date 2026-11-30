"use client";

import { useEffect, useMemo, useState } from "react";
import { Clock, Copy, Eraser, CalendarClock, ArrowDownUp, History } from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { useToast } from "@/components/ui/Toast";
import {
  PRESETS,
  dateInputToTimestamp,
  parseTimestampInput,
  resolvePreset,
  timestampInfo,
  toDatetimeLocalValue,
  type TimestampUnit,
} from "@/lib/timestamp-converter";

function ResultRow({ label, value, onCopy }: { label: string; value: string; onCopy?: () => void }) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-xl border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.03] px-4 py-3">
      <div className="min-w-0">
        <div className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">{label}</div>
        <div className="text-sm font-medium break-all tabular-nums mt-0.5">{value}</div>
      </div>
      {onCopy && (
        <button
          type="button"
          onClick={onCopy}
          aria-label={`Copy ${label}`}
          className="shrink-0 rounded-lg p-1.5 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-black/5 dark:hover:bg-white/10"
        >
          <Copy className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

export default function TimestampConverter() {
  const { copy } = useCopyToClipboard();
  const { toast } = useToast();

  // Live "now" ticker.
  const [nowMs, setNowMs] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), 100);
    return () => clearInterval(id);
  }, []);
  const nowSeconds = Math.floor(nowMs / 1000);

  // Timestamp -> date.
  const [tsInput, setTsInput] = useState("1764500000");
  const [unit, setUnit] = useState<TimestampUnit | "auto">("auto");
  const parsed = useMemo(() => parseTimestampInput(tsInput, unit), [tsInput, unit]);
  const info = useMemo(
    () => (parsed.ok && parsed.valueMs !== undefined ? timestampInfo(parsed.valueMs, nowMs) : null),
    [parsed, nowMs],
  );

  // Date -> timestamp.
  const [dateInput, setDateInput] = useState(() => toDatetimeLocalValue(Date.now()));
  const dateParsed = useMemo(() => dateInputToTimestamp(dateInput), [dateInput]);
  const dateInfo = useMemo(
    () =>
      dateParsed.ok && dateParsed.valueMs !== undefined
        ? timestampInfo(dateParsed.valueMs, nowMs)
        : null,
    [dateParsed, nowMs],
  );

  function loadPreset(name: string) {
    const preset = PRESETS.find((p) => p.name === name);
    if (!preset) return;
    const ms = resolvePreset(preset);
    setTsInput(String(Math.floor(ms / 1000)));
    setUnit("auto");
    toast({ title: `Loaded preset: ${name}`, variant: "success" });
  }

  function useNowAsTimestamp() {
    setTsInput(String(nowSeconds));
    setUnit("auto");
  }

  function setDateToNow() {
    setDateInput(toDatetimeLocalValue(Date.now()));
  }

  return (
    <div className="space-y-6">
      {/* Live current timestamp */}
      <Card>
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="inline-flex items-center gap-2 text-sm font-semibold">
            <Clock className="w-5 h-5" /> Current Unix time
          </span>
          <span className="text-xs text-zinc-500">Live — updates every tenth of a second.</span>
          <div className="ml-auto">
            <Button variant="secondary" size="sm" onClick={useNowAsTimestamp}>
              Use this timestamp below
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <ResultRow
            label="Seconds since epoch"
            value={nowSeconds.toLocaleString("en-US")}
            onCopy={() => copy(String(nowSeconds), "Seconds copied")}
          />
          <ResultRow
            label="Milliseconds since epoch"
            value={nowMs.toLocaleString("en-US")}
            onCopy={() => copy(String(nowMs), "Milliseconds copied")}
          />
        </div>
      </Card>

      {/* Timestamp -> date */}
      <Card>
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="inline-flex items-center gap-2 text-sm font-semibold">
            <ArrowDownUp className="w-5 h-5" /> Timestamp to date
          </span>
          <span className="text-xs text-zinc-500">
            Seconds or milliseconds — the unit is detected automatically.
          </span>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => setTsInput("")} disabled={tsInput === ""}>
              <Eraser className="w-4 h-4 mr-1" /> Clear
            </Button>
          </div>
        </div>

        <label className="block text-xs font-semibold text-zinc-500 mb-2">UNIX TIMESTAMP</label>
        <input
          value={tsInput}
          onChange={(e) => setTsInput(e.target.value)}
          inputMode="numeric"
          placeholder="e.g. 1764500000"
          spellCheck={false}
          className="w-full rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.03] p-4 text-lg font-semibold tracking-wide tabular-nums outline-none focus:ring-2 focus:ring-brand-500/50"
        />

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-zinc-500">UNIT:</span>
          {(["auto", "seconds", "milliseconds"] as const).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => setUnit(u)}
              className={`rounded-full px-3 py-1 text-xs font-semibold border ${
                unit === u
                  ? "bg-brand-500 text-white border-brand-500"
                  : "border-black/10 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:bg-black/5 dark:hover:bg-white/5"
              }`}
            >
              {u === "auto" ? "Auto-detect" : u === "seconds" ? "Seconds" : "Milliseconds"}
            </button>
          ))}
          {parsed.ok && parsed.detectedUnit && (
            <span className="text-xs text-zinc-500">
              Detected: {parsed.detectedUnit}
            </span>
          )}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => loadPreset(p.name)}
              title={p.hint}
              className="rounded-full px-3 py-1.5 text-xs font-semibold border border-black/10 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:bg-black/5 dark:hover:bg-white/5"
            >
              {p.name}
            </button>
          ))}
        </div>

        {parsed.ok && info ? (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
            <ResultRow label="Your local time" value={info.local} onCopy={() => copy(info.local, "Local time copied")} />
            <ResultRow label="UTC" value={info.utc} onCopy={() => copy(info.utc, "UTC time copied")} />
            <ResultRow label="ISO 8601" value={info.iso} onCopy={() => copy(info.iso, "ISO date copied")} />
            <ResultRow label="Relative" value={info.relative} onCopy={() => copy(info.relative, "Relative time copied")} />
            <ResultRow label="Unix seconds" value={String(info.seconds)} onCopy={() => copy(String(info.seconds), "Seconds copied")} />
            <ResultRow label="Unix milliseconds" value={String(info.milliseconds)} onCopy={() => copy(String(info.milliseconds), "Milliseconds copied")} />
          </div>
        ) : (
          <p className="mt-4 text-sm text-red-500">{parsed.error ?? "Enter a timestamp to convert."}</p>
        )}
      </Card>

      {/* Date -> timestamp */}
      <Card>
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="inline-flex items-center gap-2 text-sm font-semibold">
            <CalendarClock className="w-5 h-5" /> Date to timestamp
          </span>
          <span className="text-xs text-zinc-500">Pick a date and time — read as your local timezone.</span>
          <div className="ml-auto">
            <Button variant="secondary" size="sm" onClick={setDateToNow}>
              <History className="w-4 h-4 mr-1" /> Now
            </Button>
          </div>
        </div>

        <label className="block text-xs font-semibold text-zinc-500 mb-2">DATE &amp; TIME</label>
        <input
          type="datetime-local"
          value={dateInput}
          onChange={(e) => setDateInput(e.target.value)}
          className="w-full rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.03] p-4 text-base font-medium tabular-nums outline-none focus:ring-2 focus:ring-brand-500/50"
        />

        {dateParsed.ok && dateInfo ? (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
            <ResultRow label="Unix seconds" value={String(dateInfo.seconds)} onCopy={() => copy(String(dateInfo.seconds), "Seconds copied")} />
            <ResultRow label="Unix milliseconds" value={String(dateInfo.milliseconds)} onCopy={() => copy(String(dateInfo.milliseconds), "Milliseconds copied")} />
            <ResultRow label="Your local time" value={dateInfo.local} />
            <ResultRow label="Relative" value={dateInfo.relative} />
          </div>
        ) : (
          <p className="mt-4 text-sm text-red-500">{dateParsed.error}</p>
        )}
      </Card>

      <p className="text-xs text-zinc-500">
        Runs entirely in your browser — your dates never leave this device. Unix time counts
        seconds since 1 January 1970, 00:00:00 UTC; it is how servers, logs and APIs stamp
        almost every event.
      </p>
    </div>
  );
}
