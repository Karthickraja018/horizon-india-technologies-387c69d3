import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const STANDARD_CODE_RE = /\b(ASTM|ISO|IS|BS|EN|DIN|JIS)\s*:?\s*([A-Z]?)\s*-?\s*(\d+)/gi;

/**
 * Pull canonical standard codes out of free text, so "ASTM E-10", "ASTM E10" and
 * "IS : 2281/2005, ISO : 6506 Part II" become ["ASTM E10"], ["IS 2281", "ISO 6506"].
 * Years and parts are dropped on purpose: they are noise for filtering.
 */
export function extractStandardCodes(text: string): string[] {
  const codes = new Set<string>();
  const re = new RegExp(STANDARD_CODE_RE.source, "gi");
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    codes.add(`${m[1].toUpperCase()} ${m[2].toUpperCase()}${m[3]}`);
  }
  return Array.from(codes);
}

export function toSlug(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
