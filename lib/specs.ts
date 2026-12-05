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
  /**
   * Set on a model's rows when the family has several models: true when this value differs
   * between models (it is specific to the model), false when every model shares it.
   */
  varies?: boolean;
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

/**
 * Values that only say the figure is not known yet ("Confirm selected model", "Model-dependent",
 * "As per customer requirement"). They are not specifications, so they are not shown as values;
 * pages say instead that these items are confirmed with the quotation. Values that carry
 * information plus a qualifier ("Charpy / Izod, model-dependent") are kept.
 */
const PLACEHOLDER = /^(confirm\b.*|model[\s-]*dependent\.?|as per (customer|client|user) requirements?\.?|on request\.?|to be (confirmed|advised)\.?|tb[ca]\.?|n\/?a\.?|-+)$/i;

export function isPlaceholderValue(value: string): boolean {
  return PLACEHOLDER.test(value.trim());
}

/** Canonical labels of rows whose value is a placeholder, for a "confirmed with quotation" note. */
export function unconfirmedLabels(rows: { label?: string | null; value?: string | null }[] | null | undefined): string[] {
  const out: string[] = [];
  for (const row of rows || []) {
    const label = (row.label || "").trim();
    if (!label || !isPlaceholderValue(row.value || "")) continue;
    const { label: canonical } = canonicalSpec(label, row.value || "");
    if (!out.includes(canonical)) out.push(canonical);
  }
  return out;
}

/** A label that is only a quantity ("70–90 mm", "0.05 mm", "1.25 mm/turn"). */
const QUANTITY_LABEL = /^[±~]?\d[\d.,]*(\s*[–-]\s*\d[\d.,]*)?\s*[a-zµ°%]*(\/[a-z]+)?$/i;

/**
 * Rows whose label and value columns were shifted when the sheet was typed in: the label is a
 * measured quantity, or is the product's own model code while the value is a plain label
 * ("SET-20" / "Sample width", "70–90 mm" / "Sample thickness"). Showing them would pair values
 * with the wrong quantities, so they are left out until the CMS row is corrected.
 */
export function isMisalignedRow(label: string, value: string, modelCodes: string[] = []): boolean {
  if (QUANTITY_LABEL.test(label.trim())) return true;
  const isCode = modelCodes.some((m) => m && m.trim().toLowerCase() === label.trim().toLowerCase());
  return isCode && !/\d/.test(value);
}

/**
 * Raw CMS rows to canonical rows. The first row for an id wins; later duplicates, placeholder
 * values and misaligned rows are dropped. `modelCodes` are the product's model names.
 */
export function normaliseSpecRows(
  rows: { label?: string | null; value?: string | null }[] | null | undefined,
  modelCodes: string[] = [],
): SpecRow[] {
  const out: SpecRow[] = [];
  const seen = new Set<string>();
  for (const row of rows || []) {
    const label = (row.label || "").trim();
    const value = (row.value || "").trim();
    if (!label || !value || isPlaceholderValue(value) || isMisalignedRow(label, value, modelCodes)) continue;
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
    // The same figure under two labels ("Capacity" and "Charpy capacity", both 300 J) is shown once.
    if (row && row.value.length <= 64 && !picked.some((p) => p.value === row.value)) picked.push(row);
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

/**
 * Marks each model's rows as model-specific (`varies: true`) or shared by every model of the
 * family (`varies: false`). Families with one model are left unmarked.
 */
export function markVariation(models: SpecRow[][]): SpecRow[][] {
  if (models.length < 2) return models;
  const key = (v: string) => v.trim().toLowerCase();
  return models.map((rows) =>
    rows.map((row) => {
      const same = models.every((other) => {
        const match = other.find((r) => r.id === row.id);
        return match !== undefined && key(match.value) === key(row.value);
      });
      return { ...row, varies: !same };
    }),
  );
}

export interface SummarySpec extends SpecRow {
  /**
   * "model": the family's only model. "shared": every model has this value.
   * "range": the span across the family's models (from the family record, or min to max of the models' values).
   */
  scope: "model" | "shared" | "range";
}

/** "5 kN", "0.25 N", "100 Nm" -> number and unit; anything else -> null. */
function parseQuantity(value: string): { n: number; unit: string } | null {
  const m = value.trim().match(/^(\d+(?:[.,]\d+)?)\s*([A-Za-zµ°%]+(?:\/[A-Za-z]+)?)$/);
  if (!m) return null;
  return { n: Number(m[1].replace(",", ".")), unit: m[2] };
}

const formatNumber = (n: number) => String(Number(n.toFixed(4)));

/** Family-level value for a spec: the authored family row, else min–max of the models when all share a unit. */
function familyRange(id: string, familyRows: SpecRow[], values: string[]): string | null {
  const family = familyRows.find((r) => r.id === id);
  const keys = new Set(values.map((v) => v.trim().toLowerCase()));
  // A family row that differs from the models' own values and reads as a span ("5–100 kN",
  // "10X–100X (model dependent)", "Up to 1500X") is the authored family summary. A differing
  // single figure is not trusted (it may contradict the models), so the models decide.
  const readsAsSpan = (v: string) => /\d\s*(?:[a-zµ°%]+\s*)?[–-]\s*\d|\bto\b|\bup to\b|model[\s-]*dependent|\band\b/i.test(v);
  if (family && !keys.has(family.value.trim().toLowerCase()) && readsAsSpan(family.value)) {
    return family.value.replace(/\s*\((?:model[\s-]*dependent|depending on model)\)\s*$/i, "").trim();
  }
  const parsed = values.map(parseQuantity);
  if (parsed.some((q) => q === null)) return null;
  const qs = parsed as { n: number; unit: string }[];
  if (new Set(qs.map((q) => q.unit)).size !== 1) return null;
  const min = Math.min(...qs.map((q) => q.n));
  const max = Math.max(...qs.map((q) => q.n));
  const unit = qs[0].unit;
  // Magnification is written against the number ("10X"); other units take a space ("5 kN").
  if (/^x$/i.test(unit)) {
    return min === max ? `${formatNumber(min)}${unit}` : `${formatNumber(min)}${unit}–${formatNumber(max)}${unit}`;
  }
  return min === max ? `${formatNumber(min)} ${unit}` : `${formatNumber(min)}–${formatNumber(max)} ${unit}`;
}

/**
 * Card summary for a product family. A family with several models is summarised at family level:
 * shared values as they are, varying values as the family's range, and anything that cannot be
 * stated for the whole family is left out. One model's figure is never shown as the family's.
 */
export function familyKeySpecs(familyRows: SpecRow[], models: SpecRow[][], limit = 3): SummarySpec[] {
  if (models.length <= 1) {
    return keySpecs(models[0] ?? familyRows, limit).map((r) => ({ ...r, scope: "model" as const }));
  }
  const picked: SummarySpec[] = [];
  for (const id of KEY_SPEC_PRIORITY) {
    if (picked.length >= limit) break;
    const rows = models.map((m) => m.find((r) => r.id === id));
    const present = rows.filter((r): r is SpecRow => Boolean(r));
    if (present.length === 0) continue;
    const label = present[0].label;
    const values = present.map((r) => r.value);
    const allHave = present.length === models.length;
    const repeated = (v: string) => picked.some((p) => p.value === v);
    if (allHave && new Set(values.map((v) => v.trim().toLowerCase())).size === 1) {
      if (values[0].length <= 64 && !repeated(values[0])) picked.push({ id, label, value: values[0], scope: "shared" });
      continue;
    }
    if (!allHave) continue;
    const range = familyRange(id, familyRows, values);
    if (range && range.length <= 64 && !repeated(range)) picked.push({ id, label, value: range, scope: "range" });
  }
  return picked;
}
