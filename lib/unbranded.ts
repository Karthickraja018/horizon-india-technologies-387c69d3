/**
 * The site names manufacturers only in the home page's manufacturer section. The product
 * spreadsheets mention them in titles, descriptions and accessory names, so those mentions are
 * taken out as the catalogue is loaded (the spreadsheets and catalogue.json keep them).
 * Product names such as CILIKA or KingScope are not manufacturer names and stay.
 */
const RULES: [RegExp, string][] = [
  // "Product title | Maker"
  [/\s*\|\s*(Fine Manufacturing( Industries)?|FMI|Medprime|TRUEMET|Dynascan|dmq)\s*$/i, ""],
  // A maker at the end of a keyword list.
  [/,\s*(FMI|TRUEMET)\s*$/i, ""],
  [/\s*\(as specified by manufacturer\)/gi, ""],
  [/,\s*as listed by manufacturer/gi, ""],
  [/\b(contact|with) (Fine Manufacturing|FMI|manufacturer)\b/gi, "$1 us"],
  [/\bTRUEMET (?=microscope stands)/g, "Our "],
  [/\bTRUEMET offers\b/g, "We offer"],
  [/\s+from TRUEMET\b/g, ""],
  // What is left reads "Maker thing": keep the thing.
  [/\b(TRUEMET|Dynascan|dmq|KING|FMI)\b\s*/gi, ""],
];

export function withoutMakers(text: string): string {
  let out = text;
  for (const [from, to] of RULES) out = out.replace(from, to);
  if (out === text) return text;
  out = out.trim();
  // "Dynascan horizontal projectors" must not start in lower case afterwards.
  return /^[A-Z]|^dmq/.test(text) ? out.charAt(0).toUpperCase() + out.slice(1) : out;
}

/** Applies withoutMakers to every string of a record. `keep` names fields left as they are. */
export function unbranded<T>(value: T, keep: string[] = []): T {
  if (typeof value === "string") return withoutMakers(value) as T;
  if (Array.isArray(value)) return value.map((v) => unbranded(v, keep)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, keep.includes(k) ? v : unbranded(v, keep)])) as T;
  }
  return value;
}
