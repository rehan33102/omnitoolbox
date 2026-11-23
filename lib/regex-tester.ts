/**
 * Regex Tester — pure, client-side logic.
 * Everything here runs in the browser; no network calls.
 */

export type RegexFlag = "g" | "i" | "m" | "s" | "u";

export const FLAG_DEFS: { flag: RegexFlag; label: string; hint: string }[] = [
  { flag: "g", label: "Global", hint: "Find all matches, not just the first" },
  { flag: "i", label: "Ignore case", hint: "Case-insensitive matching" },
  { flag: "m", label: "Multiline", hint: "^ and $ match at line boundaries" },
  { flag: "s", label: "Dot all", hint: ". also matches newlines" },
  { flag: "u", label: "Unicode", hint: "Full Unicode mode" },
];

export interface RegexMatch {
  index: number;
  text: string;
  groups: (string | undefined)[];
  namedGroups: Record<string, string | undefined>;
}

export interface RegexResult {
  ok: boolean;
  error?: string;
  matches: RegexMatch[];
  /** Highlighted segments of the test text, in order. */
  segments: { text: string; matched: boolean; matchIndex?: number }[];
  /** Result of applying the replacement (null when no replacement given). */
  replaced: string | null;
  totalMatches: number;
}

export interface RegexPreset {
  name: string;
  pattern: string;
  flags: string;
  replacement: string;
  sample: string;
  hint: string;
}

export const MAX_PATTERN_LENGTH = 2000;
export const MAX_TEXT_LENGTH = 100000;
export const MAX_MATCHES = 1000;

export const PRESETS: RegexPreset[] = [
  {
    name: "Email address",
    pattern: "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}",
    flags: "g",
    replacement: "",
    sample: "Reach us at hello@omnitoolbox.tech or support@example.com — not at plain-text or user@.com",
    hint: "Finds email addresses in any text.",
  },
  {
    name: "URL",
    pattern: "https?://[^\\s/$.?#].[^\\s]*",
    flags: "g",
    replacement: "",
    sample: "Visit https://omnitoolbox.tech/tools/regex-tester and http://example.com/page?q=1 for details.",
    hint: "Finds http and https links.",
  },
  {
    name: "Phone number",
    pattern: "\\+?\\d[\\d\\s().-]{7,}\\d",
    flags: "g",
    replacement: "",
    sample: "Call +92 340 7560964 or (021) 555-0134, or try 0300-1234567.",
    hint: "Finds international and local phone numbers.",
  },
  {
    name: "Date (DD/MM/YYYY)",
    pattern: "\\b(\\d{2})/(\\d{2})/(\\d{4})\\b",
    flags: "g",
    replacement: "$3-$2-$1",
    sample: "Launched 23/11/2026, updated 01/12/2026. The old date 5/3/2020 does not match.",
    hint: "Captures day, month and year — replacement rewrites it as YYYY-MM-DD.",
  },
  {
    name: "IPv4 address",
    pattern: "\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b",
    flags: "g",
    replacement: "",
    sample: "Servers at 192.168.0.1 and 10.0.0.254 responded; 999.999.999.999 is not a real address but still matches the shape.",
    hint: "Finds dotted-quad addresses (shape only, not range-checked).",
  },
  {
    name: "Hex color",
    pattern: "#(?:[0-9a-fA-F]{3}){1,2}\\b",
    flags: "g",
    replacement: "",
    sample: "Brand colors: #22c55e, #f59e0b and #fff on a #1a1a1a background.",
    hint: "Finds 3- and 6-digit hex colors.",
  },
  {
    name: "Hashtag",
    pattern: "#[A-Za-z0-9_]+",
    flags: "g",
    replacement: "",
    sample: "Posting about #GTA6 and #IShowSpeed today — #gaming never sleeps.",
    hint: "Finds hashtags in social captions.",
  },
  {
    name: "Username",
    pattern: "@[A-Za-z0-9_]{3,}",
    flags: "g",
    replacement: "",
    sample: "Thanks @Rehan331022 and @GeschichtenAusStahl — hi @ab for the tip.",
    hint: "Finds @mentions of 3+ characters.",
  },
  {
    name: "Numbers with commas",
    pattern: "\\b\\d{1,3}(?:,\\d{3})+(?:\\.\\d+)?\\b",
    flags: "g",
    replacement: "",
    sample: "Revenue hit 1,250,000 this year, up from 950,000 and 12,500.50 last quarter.",
    hint: "Finds thousands-separated numbers.",
  },
  {
    name: "Duplicate words",
    pattern: "\\b(\\w+)\\s+\\1\\b",
    flags: "gi",
    replacement: "$1",
    sample: "This is is a test test of the the duplicate word finder.",
    hint: "Finds a word repeated twice in a row — replacement removes the duplicate.",
  },
];

function buildSegments(
  text: string,
  matches: RegexMatch[],
): RegexResult["segments"] {
  const segments: RegexResult["segments"] = [];
  let cursor = 0;
  matches.forEach((m, i) => {
    if (m.index > cursor) {
      segments.push({ text: text.slice(cursor, m.index), matched: false });
    }
    // Zero-length matches (e.g. ^, \b) have no visible text — show a caret marker.
    segments.push({
      text: m.text === "" ? "∅" : m.text,
      matched: true,
      matchIndex: i,
    });
    cursor = m.index + m.text.length;
  });
  if (cursor < text.length) {
    segments.push({ text: text.slice(cursor), matched: false });
  }
  return segments;
}

export function testRegex(
  pattern: string,
  flags: string,
  text: string,
  replacement: string,
): RegexResult {
  const empty: RegexResult = {
    ok: true,
    matches: [],
    segments: [{ text, matched: false }],
    replaced: null,
    totalMatches: 0,
  };
  if (pattern.trim() === "") return empty;

  let re: RegExp;
  try {
    re = new RegExp(pattern, flags);
  } catch (err) {
    return {
      ...empty,
      ok: false,
      error: err instanceof Error ? err.message : "Invalid regular expression",
      segments: [{ text, matched: false }],
    };
  }

  const global = flags.includes("g");
  const matches: RegexMatch[] = [];
  let guard = 0;
  try {
    if (global) {
      re.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = re.exec(text)) !== null) {
        matches.push({
          index: m.index,
          text: m[0],
          groups: Array.from(m.slice(1)),
          namedGroups: { ...(m.groups ?? {}) },
        });
        if (matches.length >= MAX_MATCHES) break;
        // Avoid infinite loop on zero-length matches.
        if (m[0] === "") re.lastIndex++;
        if (++guard > MAX_MATCHES + 100) break;
      }
    } else {
      const m = re.exec(text);
      if (m) {
        matches.push({
          index: m.index,
          text: m[0],
          groups: Array.from(m.slice(1)),
          namedGroups: { ...(m.groups ?? {}) },
        });
      }
    }
  } catch (err) {
    return {
      ...empty,
      ok: false,
      error: err instanceof Error ? err.message : "Regex execution failed",
      segments: [{ text, matched: false }],
    };
  }

  let replaced: string | null = null;
  if (replacement !== "") {
    try {
      const re2 = new RegExp(pattern, flags);
      replaced = text.replace(re2, replacement);
    } catch {
      replaced = null;
    }
  }

  return {
    ok: true,
    matches,
    segments: buildSegments(text, matches),
    replaced,
    totalMatches: matches.length,
  };
}

export function flagsString(selected: Record<RegexFlag, boolean>): string {
  return FLAG_DEFS.filter((f) => selected[f.flag]).map((f) => f.flag).join("");
}
