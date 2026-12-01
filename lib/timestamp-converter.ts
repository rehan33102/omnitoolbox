/**
 * Unix Timestamp Converter — pure, client-side logic.
 * Everything here runs in the browser; no network calls.
 */

export type TimestampUnit = "seconds" | "milliseconds";

/** A timestamp larger than this magnitude is treated as milliseconds. */
export const MS_THRESHOLD = 1e11; // ~5138-11-16 in seconds, ~1973-03-03 in ms
export const MAX_INPUT_LENGTH = 20;

export interface ParsedTimestamp {
  ok: boolean;
  error?: string;
  /** Value in milliseconds since the Unix epoch. */
  valueMs?: number;
  unit?: TimestampUnit;
  /** The unit that was detected (or forced). */
  detectedUnit?: TimestampUnit;
}

export interface DateInfo {
  /** e.g. "Mon, 30 Nov 2026, 10:48:00 (PKT)" */
  local: string;
  /** e.g. "Mon, 30 Nov 2026, 05:48:00 UTC" */
  utc: string;
  /** ISO 8601, e.g. "2026-11-30T05:48:00.000Z" */
  iso: string;
  /** Weekday name, e.g. "Monday" */
  weekday: string;
  /** Human relative label, e.g. "3 hours ago" / "in 2 days" */
  relative: string;
  /** Seconds since epoch. */
  seconds: number;
  /** Milliseconds since epoch. */
  milliseconds: number;
}

/**
 * Detect whether a numeric timestamp is in seconds or milliseconds.
 * Anything with magnitude >= 1e11 must be milliseconds: as seconds that
 * would be the year 5138, as milliseconds it is March 1973.
 */
export function detectUnit(value: number): TimestampUnit {
  return Math.abs(value) >= MS_THRESHOLD ? "milliseconds" : "seconds";
}

/**
 * Parse a user-typed timestamp. Accepts integers and decimals, with optional
 * surrounding whitespace and a leading minus sign (pre-1970 dates).
 * `forceUnit` overrides auto-detection.
 */
export function parseTimestampInput(
  raw: string,
  forceUnit: TimestampUnit | "auto" = "auto",
): ParsedTimestamp {
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    return { ok: false, error: "Enter a timestamp to convert." };
  }
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return { ok: false, error: "That timestamp looks too long — check the number." };
  }
  if (!/^-?\d+(\.\d+)?$/.test(trimmed)) {
    return { ok: false, error: "Only digits (and one decimal point) are allowed." };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, error: "That number is out of range." };
  }
  const unit: TimestampUnit = forceUnit === "auto" ? detectUnit(value) : forceUnit;
  const valueMs = unit === "seconds" ? value * 1000 : value;
  if (Math.abs(valueMs) > 8.64e15) {
    // JS Date max is ±8.64e15 ms — beyond that the date is invalid.
    return { ok: false, error: "That date is outside the supported range (year 275760)." };
  }
  const date = new Date(valueMs);
  if (Number.isNaN(date.getTime())) {
    return { ok: false, error: "That timestamp does not map to a valid date." };
  }
  return { ok: true, valueMs, unit, detectedUnit: detectUnit(value) };
}

/** Human relative label for `ms` compared with `nowMs` (defaults to now). */
export function formatRelative(ms: number, nowMs: number = Date.now()): string {
  const diff = ms - nowMs;
  const abs = Math.abs(diff);
  const future = diff > 0;
  const suffix = future ? "from now" : "ago";
  if (abs < 1000) return "just now";
  const seconds = Math.floor(abs / 1000);
  if (seconds < 60) return `${seconds} second${seconds === 1 ? "" : "s"} ${suffix}`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"} ${suffix}`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ${suffix}`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} day${days === 1 ? "" : "s"} ${suffix}`;
  // Calendar-aware whole months: day-count division (days / 30.44) reads
  // 365 days as 11.99 months, so a date 12 calendar months back showed
  // "11 months ago" instead of "1 year ago". Count real calendar months.
  const from = new Date(Math.min(ms, nowMs));
  const to = new Date(Math.max(ms, nowMs));
  let months =
    (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
  if (to.getDate() < from.getDate()) months -= 1;
  if (months < 12) return `${months} month${months === 1 ? "" : "s"} ${suffix}`;
  const years = Math.floor(months / 12);
  return `${years} year${years === 1 ? "" : "s"} ${suffix}`;
}

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

function formatLocal(date: Date): string {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return `${WEEKDAYS[date.getDay()]}, ${pad(date.getDate())} ${date.toLocaleString("en-US", { month: "short" })} ${date.getFullYear()}, ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())} (${tz})`;
}

function formatUtc(date: Date): string {
  return `${WEEKDAYS[date.getUTCDay()]}, ${pad(date.getUTCDate())} ${date.toLocaleString("en-US", { month: "short", timeZone: "UTC" })} ${date.getUTCFullYear()}, ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}:${pad(date.getUTCSeconds())} UTC`;
}

/** Full breakdown of a millisecond epoch value. */
export function timestampInfo(valueMs: number, nowMs: number = Date.now()): DateInfo {
  const date = new Date(valueMs);
  return {
    local: formatLocal(date),
    utc: formatUtc(date),
    iso: date.toISOString(),
    weekday: WEEKDAYS[date.getDay()],
    relative: formatRelative(valueMs, nowMs),
    seconds: Math.floor(valueMs / 1000),
    milliseconds: valueMs,
  };
}

/**
 * Convert a `datetime-local` input value ("2026-11-30T10:48") into epoch ms.
 * The value is interpreted in the visitor's local timezone, as the browser does.
 */
export function dateInputToTimestamp(value: string): ParsedTimestamp {
  if (!value) {
    return { ok: false, error: "Pick a date and time first." };
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return { ok: false, error: "That date and time could not be read." };
  }
  return { ok: true, valueMs: date.getTime(), unit: "milliseconds", detectedUnit: "milliseconds" };
}

/** Format epoch ms as a `datetime-local` input value in local time. */
export function toDatetimeLocalValue(valueMs: number): string {
  const d = new Date(valueMs);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export interface TimestampPreset {
  name: string;
  /** Epoch ms, or a function evaluated when the preset is loaded. */
  valueMs: number | (() => number);
  hint: string;
}

function startOfToday(): number {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function endOfToday(): number {
  const d = new Date();
  d.setHours(23, 59, 59, 999);
  return d.getTime();
}

export const PRESETS: TimestampPreset[] = [
  {
    name: "Right now",
    valueMs: () => Date.now(),
    hint: "The current moment.",
  },
  {
    name: "Unix epoch",
    valueMs: 0,
    hint: "1 January 1970, 00:00:00 UTC — where Unix time starts.",
  },
  {
    name: "Start of today",
    valueMs: startOfToday,
    hint: "Today at 00:00:00 in your timezone.",
  },
  {
    name: "End of today",
    valueMs: endOfToday,
    hint: "Today at 23:59:59 in your timezone.",
  },
  {
    name: "New Year 2027",
    valueMs: Date.UTC(2027, 0, 1),
    hint: "1 January 2027, 00:00:00 UTC.",
  },
  {
    name: "Y2K38 limit",
    valueMs: 2147483647 * 1000,
    hint: "19 January 2038 — the largest 32-bit signed Unix timestamp.",
  },
];

export function resolvePreset(preset: TimestampPreset): number {
  return typeof preset.valueMs === "function" ? preset.valueMs() : preset.valueMs;
}
