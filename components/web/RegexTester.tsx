"use client";

import { useMemo, useState } from "react";
import { Regex, Copy, Eraser, FlaskConical, Replace, ListChecks } from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { useToast } from "@/components/ui/Toast";
import {
  FLAG_DEFS,
  PRESETS,
  flagsString,
  testRegex,
  MAX_PATTERN_LENGTH,
  MAX_TEXT_LENGTH,
  type RegexFlag,
} from "@/lib/regex-tester";

const DEFAULT_SAMPLE = `Reach the team at hello@omnitoolbox.tech or support@example.com.
Call +92 340 7560964, or visit https://omnitoolbox.tech for the full toolbox.
Brand colors are #22c55e and #f59e0b — launch date 23/11/2026.`;

export default function RegexTester() {
  const [pattern, setPattern] = useState("[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}");
  const [flags, setFlags] = useState<Record<RegexFlag, boolean>>({
    g: true, i: false, m: false, s: false, u: false,
  });
  const [text, setText] = useState(DEFAULT_SAMPLE);
  const [replacement, setReplacement] = useState("");
  const [activePreset, setActivePreset] = useState("Email address");
  const { copy } = useCopyToClipboard();
  const { toast } = useToast();

  const flagStr = flagsString(flags);
  const result = useMemo(
    () => testRegex(pattern, flagStr, text, replacement),
    [pattern, flagStr, text, replacement],
  );

  function toggleFlag(flag: RegexFlag) {
    setFlags((f) => ({ ...f, [flag]: !f[flag] }));
  }

  function loadPreset(name: string) {
    const preset = PRESETS.find((p) => p.name === name);
    if (!preset) return;
    setPattern(preset.pattern);
    setFlags({
      g: preset.flags.includes("g"),
      i: preset.flags.includes("i"),
      m: preset.flags.includes("m"),
      s: preset.flags.includes("s"),
      u: preset.flags.includes("u"),
    });
    setReplacement(preset.replacement);
    setText(preset.sample);
    setActivePreset(name);
    toast({ title: `Loaded preset: ${name}`, variant: "success" });
  }

  function clearAll() {
    setPattern("");
    setText("");
    setReplacement("");
    setActivePreset("");
  }

  function copyMatches() {
    const lines = result.matches.map(
      (m, i) => `${i + 1}. "${m.text}" at ${m.index}`,
    );
    copy(lines.join("\n") || "No matches", "Matches copied");
  }

  const hasPattern = pattern.trim() !== "";

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="inline-flex items-center gap-2 text-sm font-semibold">
            <Regex className="w-5 h-5" /> Regex Tester
          </span>
          <span className="text-xs text-zinc-500">Runs entirely in your browser — your pattern and text never leave this device.</span>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="secondary" size="sm" onClick={() => { setText(DEFAULT_SAMPLE); setActivePreset(""); }}>
              Load sample
            </Button>
            <Button variant="ghost" size="sm" onClick={clearAll} disabled={!hasPattern && text === ""}>
              <Eraser className="w-4 h-4 mr-1" /> Clear
            </Button>
          </div>
        </div>

        <label className="block text-xs font-semibold text-zinc-500 mb-2">REGULAR EXPRESSION</label>
        <div className="flex items-stretch gap-0 rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.03] focus-within:ring-2 focus-within:ring-brand-500/50 overflow-hidden">
          <span className="flex items-center px-3 text-lg font-bold text-zinc-400 select-none">/</span>
          <input
            value={pattern}
            onChange={(e) => { setPattern(e.target.value.slice(0, MAX_PATTERN_LENGTH)); setActivePreset(""); }}
            placeholder="e.g. \d{4}-\d{2}-\d{2}"
            spellCheck={false}
            autoComplete="off"
            className="flex-1 min-w-0 bg-transparent py-3 text-sm font-mono outline-none"
          />
          <span className="flex items-center px-3 text-lg font-bold text-zinc-400 select-none">/</span>
          <span className="flex items-center pr-3 text-sm font-mono font-bold text-brand-600 dark:text-brand-400 select-none">
            {flagStr || "—"}
          </span>
        </div>
        <p className="mt-1 text-xs text-zinc-500">
          {pattern.length.toLocaleString()} / {MAX_PATTERN_LENGTH.toLocaleString()} characters
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {FLAG_DEFS.map((f) => (
            <button
              key={f.flag}
              type="button"
              onClick={() => toggleFlag(f.flag)}
              title={f.hint}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                flags[f.flag]
                  ? "bg-brand-500 text-white border-brand-500"
                  : "border-black/10 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:border-brand-500/60"
              }`}
            >
              {f.flag} · {f.label}
            </button>
          ))}
        </div>

        {!result.ok && (
          <div className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400">
            <span className="font-semibold">Invalid expression: </span>
            {result.error}
          </div>
        )}

        {result.ok && hasPattern && (
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${result.totalMatches > 0 ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" : "bg-zinc-500/15 text-zinc-500"}`}>
              <ListChecks className="w-3.5 h-3.5" />
              {result.totalMatches} match{result.totalMatches === 1 ? "" : "es"}
            </span>
            <span className="text-xs text-zinc-500">
              {result.totalMatches > 0
                ? "Matches are highlighted below — hover a group to see captures."
                : "No matches in the test text. Try a preset or adjust the pattern."}
            </span>
            {result.totalMatches > 0 && (
              <Button variant="ghost" size="sm" className="ml-auto" onClick={copyMatches}>
                <Copy className="w-4 h-4 mr-1" /> Copy matches
              </Button>
            )}
          </div>
        )}

        <label className="block text-xs font-semibold text-zinc-500 mt-5 mb-2">TEST TEXT</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, MAX_TEXT_LENGTH))}
          placeholder="Paste the text you want to test your pattern against…"
          spellCheck={false}
          className="w-full h-44 rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.03] p-4 text-sm leading-6 outline-none focus:ring-2 focus:ring-brand-500/50 resize-y"
        />
        <p className="mt-1 text-xs text-zinc-500">
          {text.length.toLocaleString()} / {MAX_TEXT_LENGTH.toLocaleString()} characters
        </p>

        {hasPattern && result.ok && text !== "" && (
          <div className="mt-4">
            <label className="block text-xs font-semibold text-zinc-500 mb-2">HIGHLIGHTED MATCHES</label>
            <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.03] p-4 text-sm leading-7 whitespace-pre-wrap break-words font-mono">
              {result.segments.map((seg, i) =>
                seg.matched ? (
                  <mark
                    key={i}
                    title={seg.matchIndex !== undefined ? `Match ${seg.matchIndex + 1}` : undefined}
                    className="rounded bg-amber-400/70 dark:bg-amber-500/60 text-black px-0.5"
                  >
                    {seg.text}
                  </mark>
                ) : (
                  <span key={i}>{seg.text}</span>
                ),
              )}
            </div>
          </div>
        )}
      </Card>

      <Card>
        <div className="flex items-center gap-2 mb-2">
          <Replace className="w-5 h-5" />
          <h2 className="font-semibold">Replace</h2>
          <span className="text-xs text-zinc-500">Use $1, $2… for capture groups, $&amp; for the whole match</span>
        </div>
        <input
          value={replacement}
          onChange={(e) => setReplacement(e.target.value)}
          placeholder="Replacement text — leave empty to skip"
          spellCheck={false}
          className="w-full rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.03] px-4 py-3 text-sm font-mono outline-none focus:ring-2 focus:ring-brand-500/50"
        />
        {result.replaced !== null && (
          <div className="mt-3">
            <label className="block text-xs font-semibold text-zinc-500 mb-2">RESULT</label>
            <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.03] p-4 text-sm leading-6 whitespace-pre-wrap break-words font-mono">
              {result.replaced}
            </div>
            <div className="mt-2 flex justify-end">
              <Button variant="ghost" size="sm" onClick={() => copy(result.replaced ?? "", "Result copied")}>
                <Copy className="w-4 h-4 mr-1" /> Copy result
              </Button>
            </div>
          </div>
        )}
      </Card>

      {result.matches.length > 0 && (
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <ListChecks className="w-5 h-5" />
            <h2 className="font-semibold">Match details</h2>
            <span className="text-xs text-zinc-500">Capture groups per match</span>
          </div>
          <ul className="space-y-3">
            {result.matches.slice(0, 50).map((m, i) => (
              <li key={i} className="rounded-xl border border-black/10 dark:border-white/10 px-4 py-3 text-sm">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-bold text-zinc-500">#{i + 1}</span>
                  <code className="font-mono font-semibold bg-amber-400/30 dark:bg-amber-500/20 rounded px-1.5 py-0.5 break-all">
                    {m.text === "" ? "(empty match)" : m.text}
                  </code>
                  <span className="text-xs text-zinc-500">at index {m.index}</span>
                </div>
                {m.groups.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {m.groups.map((g, gi) => (
                      <span key={gi} className="rounded-full bg-black/[0.05] dark:bg-white/[0.06] px-2.5 py-1 text-xs font-mono">
                        ${gi + 1} = {g === undefined ? "(no match)" : `"${g}"`}
                      </span>
                    ))}
                    {Object.entries(m.namedGroups).map(([name, value]) => (
                      <span key={name} className="rounded-full bg-brand-500/10 text-brand-700 dark:text-brand-300 px-2.5 py-1 text-xs font-mono">
                        {name} = {value === undefined ? "(no match)" : `"${value}"`}
                      </span>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
          {result.matches.length > 50 && (
            <p className="mt-3 text-xs text-zinc-500">Showing the first 50 of {result.totalMatches} matches.</p>
          )}
        </Card>
      )}

      <Card>
        <div className="flex items-center gap-2 mb-2">
          <FlaskConical className="w-5 h-5" />
          <h2 className="font-semibold">Common patterns</h2>
        </div>
        <p className="text-sm text-zinc-500 mb-4">Tap a preset to load its pattern, flags, replacement and a sample text.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {PRESETS.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => loadPreset(p.name)}
              className={`text-left rounded-2xl border px-4 py-3 transition-colors ${
                activePreset === p.name
                  ? "border-brand-500 bg-brand-500/10"
                  : "border-black/10 dark:border-white/10 hover:border-brand-500/60"
              }`}
            >
              <div className="text-sm font-semibold">{p.name}</div>
              <div className="mt-1 font-mono text-xs text-zinc-500 break-all">/{p.pattern}/{p.flags}</div>
              <div className="mt-1 text-xs text-zinc-500">{p.hint}</div>
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}
