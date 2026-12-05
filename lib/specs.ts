/**
 * Canonical specification identifiers.
 *
 * The CMS spec tables were typed by hand from supplier sheets, so one quantity shows up under
 * several labels ("Throat depth", "Throat Depth", "Depth of Throat"). Every spec row is keyed
 * by a canonical id here, which is what lets a model's row replace its family's row and lets
 * comparison tables line up. Values are never changed.
 */

export interface SpecRow {
  /** Canonical id, e.g. "throat-depth". Stable across products. */
  id: string;
  /** Display label for the canonical id. */
  label: string;
  value: string;
}

/** Synonym groups: canonical id, display label, and every raw label (lower-cased) that means it. */
const SYNONYMS: [id: string, label: string, aliases: string[]][] = [
  ["test-method", "Test method", ["test method", "testing method", "test methods", "method", "test type"]],
  ["test-loads", "Test loads", ["test loads", "test load", "test forces", "load"]],
  ["maximum-test-load", "Maximum test load", ["maximum test load", "maximum test force"]],
  ["load-range", "Load range", ["load range"]],
  ["load-accuracy", "Load accuracy", ["load accuracy", "test load accuracy"]],
  ["load-resolution", "Load resolution", ["load resolution"]],
  ["max-test-height", "Maximum test height", ["maximum test height", "max test height"]],
  ["throat-depth", "Throat depth", ["throat depth", "depth of throat"]],
  // "Supply" alone is mapped in canonicalSpec only when its value is electrical (it can also mean "standard or optional").
  ["power-supply", "Power supply", ["power", "power supply", "electrical supply"]],
  ["dimensions", "Dimensions", ["dimensions", "approx. dimensions", "approx dimensions"]],
  ["weight", "Weight", ["weight", "approx. weight", "approx weight", "machine weight"]],
  ["standards", "Standards", ["standard", "standards"]],
  // "Use" is not merged here: in the data it describes where a probe is used, not the product's applications.
  ["applications", "Applications", ["application", "applications"]],
  ["magnification", "Magnification", ["magnification", "magnifications"]],
  ["measurement-least-count", "Measurement least count", ["measurement least count"]],
  ["measurement-range", "Measuring range", ["measurement range", "measuring range"]],
  ["interfaces", "Interfaces", ["interface", "interfaces", "data interface"]],
  ["focusing", "Focusing", ["focus", "focusing"]],
  ["model", "Model", ["model"]],
  ["models", "Models", ["models"]],
];

const ALIAS_INDEX = new Map<string, { id: string; label: string }>();
for (const [id, label, aliases] of SYNONYMS) {
  for (const alias of aliases) ALIAS_INDEX.set(alias, { id, label });
}

function slugId(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

/**
 * Sentence case that keeps acronyms and model codes ("XY Table" -> "XY table",
 * "PV 600EM Accuracy" -> "PV 600EM accuracy"), so the same id always gets the same label.
 */
function sentenceCase(label: string): string {
  const words = label.trim().split(/\s+/);
  return words
    .map((w, i) => {
      if (i === 0) return w.charAt(0).toUpperCase() + w.slice(1);
      const upper = (w.match(/[A-Z]/g) || []).length;
      const hasDigit = /\d/.test(w);
      if (upper >= 2 || hasDigit) return w;
      return w.toLowerCase();
    })
    .join(" ");
}

const ELECTRICAL = /\d\s*v\b|volt|phase|\bhz\b|\bac\b|\bdc\b|battery|usb|mains/i;

export function canonicalSpec(rawLabel: string, value = ""): { id: string; label: string } {
  const key = rawLabel.trim().toLowerCase().replace(/\s+/g, " ");
  if (key === "supply" && ELECTRICAL.test(value)) return { id: "power-supply", label: "Power supply" };
  const known = ALIAS_INDEX.get(key);
  if (known) return known;
  return { id: slugId(rawLabel), label: sentenceCase(rawLabel) };
}

/** Raw CMS rows to canonical rows. The first row for an id wins; later duplicates are dropped. */
export function normaliseSpecRows(rows: { label?: string | null; value?: string | null }[] | null | undefined): SpecRow[] {
  const out: SpecRow[] = [];
  const seen = new Set<string>();
  for (const row of rows || []) {
    const label = (row.label || "").trim();
    const value = (row.value || "").trim();
    if (!label || !value) continue;
    const { id, label: canonicalLabel } = canonicalSpec(label, value);
    if (!id || seen.has(id)) continue;
    seen.add(id);
    out.push({ id, label: canonicalLabel, value });
  }
  return out;
}

/**
 * Specs for one model: the model's own rows first, then the family rows it does not override.
 * Rows that only repeat what the page already says (a "Model" row equal to the model name,
 * a "Models" list when the model selector is shown) are left out.
 */
export function mergeSpecs(
  modelRows: SpecRow[],
  familyRows: SpecRow[],
  context: { modelName?: string; hasModelSelector?: boolean } = {},
): SpecRow[] {
  const own = new Set(modelRows.map((r) => r.id));
  const merged = [...modelRows, ...familyRows.filter((r) => !own.has(r.id))];
  const model = (context.modelName || "").trim().toLowerCase();
  return merged.filter((r) => {
    if (r.id === "model" && model && r.value.trim().toLowerCase() === model) return false;
    if (r.id === "models" && context.hasModelSelector) return false;
    return true;
  });
}

/**
 * The variant collection also stores loads and resolution in dedicated fields. They are only
 * shown as specifications when they hold a measured value (contain a digit) and do not repeat a
 * value already in the spec table; descriptive text such as "Pendulum impact" is not a load.
 */
export function builtInVariantRows(
  variant: { majorLoads?: string | null; minorLoads?: string | null; resolution?: string | null },
  existing: SpecRow[],
): SpecRow[] {
  const values = new Set(existing.map((r) => r.value.trim().toLowerCase()));
  const ids = new Set(existing.map((r) => r.id));
  const candidates: SpecRow[] = [
    { id: "test-loads", label: "Test loads", value: variant.majorLoads || "" },
    { id: "minor-loads", label: "Minor loads", value: variant.minorLoads || "" },
    { id: "resolution", label: "Resolution", value: variant.resolution || "" },
  ];
  return candidates.filter((c) => {
    const v = c.value.trim();
    return v && /\d/.test(v) && !ids.has(c.id) && !values.has(v.toLowerCase());
  });
}

/** Ids worth summarising at the top of a product page or on a card, most telling first. */
const KEY_SPEC_PRIORITY = [
  "capacity",
  "maximum-test-load",
  "torque-capacity",
  "charpy-capacity",
  "test-loads",
  "load-range",
  "maximum-bending-moment",
  "total-magnification",
  "magnification",
  "zoom-range",
  "slide-capacity",
  "measurement-range",
  "range",
  "accuracy",
  "load-accuracy",
  "torque-accuracy",
  "load-resolution",
  "resolution",
  "measurement-least-count",
  "max-test-height",
  "throat-depth",
  "working-distance",
  "screen",
  "display",
];

/** Up to `limit` short, quantitative specs for a summary. Long prose values are skipped. */
export function keySpecs(rows: SpecRow[], limit = 4): SpecRow[] {
  const byId = new Map(rows.map((r) => [r.id, r]));
  const picked: SpecRow[] = [];
  for (const id of KEY_SPEC_PRIORITY) {
    const row = byId.get(id);
    if (row && row.value.length <= 64) picked.push(row);
    if (picked.length >= limit) break;
  }
  return picked;
}

/** Same brand written several ways in the CMS. Display only; the CMS value is untouched. */
const BRAND_ALIASES: Record<string, string> = {
  fine: "FMI",
  "fine manufacturing": "FMI",
  "fine manufacturing industries": "FMI",
  fmi: "FMI",
};

export function canonicalBrand(brand?: string | null): string {
  const b = (brand || "").trim();
  if (!b) return "";
  return BRAND_ALIASES[b.toLowerCase()] ?? b;
}
