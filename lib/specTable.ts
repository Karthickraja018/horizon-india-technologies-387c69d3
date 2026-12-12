/**
 * The technical specification table of one product type, used by both the range page and the
 * PDF brochure so they always state the same figures.
 */
import type { Accessory, Product } from "@/types";

export interface SpecTableData {
  /** Column headings: the model names, or the item names of an accessory listing. */
  columns: string[];
  rows: { label: string; values: string[] }[];
  /** Specifications the catalogue marks as "confirm with quotation". */
  unconfirmed: string[];
}

export const NO_VALUE = "—";

export function specTable(product: Product): SpecTableData {
  if (product.isAccessory && product.variants.length > 0) return accessoryTable(product);

  const variants = product.variants;
  const columns = variants.length > 0 ? variants.map((v) => v.modelName) : [product.model || product.name];
  const specSets = variants.length > 0 ? variants.map((v) => v.specs) : [product.specs];
  const rows: SpecTableData["rows"] = [];
  const same = (value: string) => columns.map(() => value);

  if (columns.length === 1 && (variants.length > 0 || product.model)) rows.push({ label: "Model number", values: columns });
  const types = variants.map((v) => v.type || "");
  if (types.some((t) => t && t !== product.name)) rows.push({ label: "Type", values: types.map((t) => t || NO_VALUE) });

  const seen = new Set<string>();
  for (const spec of specSets.flat()) {
    if (seen.has(spec.id)) continue;
    seen.add(spec.id);
    rows.push({ label: spec.label, values: specSets.map((set) => set.find((r) => r.id === spec.id)?.value || NO_VALUE) });
  }

  if (!seen.has("standards") && product.standardsSupported.length > 0) {
    rows.push({ label: "Standards", values: same(product.standardsSupported.join(", ")) });
  }

  const unconfirmed = variants.length > 0 ? variants.flatMap((v) => v.unconfirmed) : product.unconfirmed;
  return { columns, rows, unconfirmed: Array.from(new Set(unconfirmed)) };
}

/** An accessory listing's items are not models to compare: one row per item. */
function accessoryTable(product: Product): SpecTableData {
  return {
    columns: ["Details"],
    rows: product.variants.map((v) => ({
      label: v.modelName,
      values: [
        [v.type, ...v.specs.filter((s) => s.id !== "accessory-group").map((s) => `${s.label}: ${s.value}`)]
          .filter(Boolean)
          .join(" · ") || NO_VALUE,
      ],
    })),
    unconfirmed: [],
  };
}

/** Neighbouring columns with the same value are one cell. */
export function mergeCells(values: string[]): { value: string; span: number }[] {
  const out: { value: string; span: number }[] = [];
  for (const value of values) {
    const last = out[out.length - 1];
    if (last && last.value === value) last.span += 1;
    else out.push({ value, span: 1 });
  }
  return out;
}

/** Accessories of the type and of all its models, each listed once. */
export function allAccessories(product: Product): Accessory[] {
  const seen = new Set<string>();
  return [...product.accessories, ...product.variants.flatMap((v) => v.accessories)].filter((a) => {
    const key = `${a.category}|${a.name.toLowerCase()}|${(a.description || "").toLowerCase()}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** Listed features of the type, or those of its models when the type has none. */
export function allFeatures(product: Product): string[] {
  const list = product.features.length > 0 ? product.features : product.variants.flatMap((v) => v.features);
  return Array.from(new Set(list));
}
