import type { Category, Product } from "@/types";
import { familyKeySpecs, type SummarySpec } from "@/lib/specs";
import { tally } from "@/lib/counts";
import { extractStandardCodes } from "@/lib/utils";

/** The slice of a product family that listings, search and cards need. Small enough to ship to the client. */
export interface CatalogueItem {
  id: string;
  name: string;
  slug: string;
  href: string;
  categorySlug: string;
  categoryName: string;
  subCategory?: string;
  brand?: string;
  image?: string;
  /** Model names of the family's models, or its single model code (items, for accessory listings). */
  models: string[];
  /** Family-level summary: shared values and ranges across models, never one model's figure. */
  keySpecs: SummarySpec[];
  /** Canonical standard codes, e.g. "ASTM E10". */
  standards: string[];
  applications: string[];
  isAccessory: boolean;
  isFeatured: boolean;
}

export function toCatalogueItem(p: Product): CatalogueItem {
  const models = p.variants.map((v) => v.modelName).filter(Boolean);
  const standardsText = [...p.standardsSupported, ...p.variants.flatMap((v) => v.standards)].join(" ; ");
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    href: `/products/${p.categorySlug}/${p.slug}`,
    categorySlug: p.categorySlug,
    categoryName: p.category,
    subCategory: p.subCategory || undefined,
    brand: p.brand || undefined,
    image: p.image || undefined,
    models: models.length > 0 ? models : p.model ? [p.model] : [],
    keySpecs: familyKeySpecs(p.specs, p.variants.map((v) => v.specs), 3),
    standards: extractStandardCodes(standardsText),
    applications: p.applications,
    isAccessory: p.isAccessory,
    isFeatured: !!p.isFeatured,
  };
}

/** Instruments before accessory listings, then by name. */
export function sortCatalogue(items: CatalogueItem[]): CatalogueItem[] {
  return [...items].sort(
    (a, b) => Number(a.isAccessory) - Number(b.isAccessory) || a.name.localeCompare(b.name),
  );
}

export function normaliseQuery(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

/**
 * Every term must appear in the item's name, models, brand, type, category, applications or
 * standards. Model numbers also match without separators ("TKB3000" finds "TKB-3000").
 */
export function matchesQuery(item: CatalogueItem, query: string): boolean {
  const terms = normaliseQuery(query).split(" ").filter(Boolean);
  if (terms.length === 0) return true;
  const haystack = normaliseQuery(
    [
      item.name,
      item.subCategory,
      item.categoryName,
      item.brand,
      ...item.models,
      ...item.standards,
      ...item.applications,
    ]
      .filter(Boolean)
      .join(" "),
  );
  const compact = haystack.replace(/ /g, "");
  return terms.every((t) => haystack.includes(t) || compact.includes(t));
}

export interface CatalogueStats {
  /** Instrument families (accessory listings excluded). */
  instruments: number;
  /** Instrument models across those families. Accessory items are not models. */
  models: number;
  /** Every catalogue listing, accessory listings included. */
  listings: number;
  accessoryListings: number;
  categories: number;
  brands: string[];
}

/** Site-wide numbers, defined in lib/counts so every page states the same figures. */
export function catalogueStats(products: Product[], categories: Category[]): CatalogueStats {
  const brands = Array.from(new Set(products.map((p) => p.brand).filter((b): b is string => Boolean(b)))).sort();
  const t = tally(products.map((p) => ({ isAccessory: p.isAccessory, variantCount: p.variants.length })));
  return {
    instruments: t.instruments,
    models: t.models,
    listings: t.listings,
    accessoryListings: t.accessoryListings,
    categories: categories.length,
    brands,
  };
}

/**
 * Curated home-page selection: the first featured instrument of each category (in category
 * order), so every category is represented once. `isFeatured` is set on many families in the
 * CMS, so it is a candidate flag here, not a list.
 */
export function curatedSelection(items: CatalogueItem[], categories: Category[], limit = 8): CatalogueItem[] {
  const picked: CatalogueItem[] = [];
  const instruments = items.filter((i) => !i.isAccessory && i.image);
  for (const c of categories) {
    const inCat = instruments.filter((i) => i.categorySlug === c.slug);
    const choice = inCat.find((i) => i.isFeatured) || inCat[0];
    if (choice) picked.push(choice);
    if (picked.length >= limit) return picked;
  }
  for (const i of instruments.filter((x) => x.isFeatured)) {
    if (picked.length >= limit) break;
    if (!picked.includes(i)) picked.push(i);
  }
  return picked;
}

/**
 * Industries and uses named in the products' own "Applications" lists, most common first.
 * Used for the "where our equipment is used" section, so it only shows what the data says.
 */
export function topApplications(products: Product[], limit = 10): { name: string; count: number }[] {
  const counts = new Map<string, { name: string; count: number }>();
  for (const p of products) {
    if (p.isAccessory) continue;
    for (const raw of Array.from(new Set(p.applications.map((a) => a.trim()).filter((a) => a.length > 2 && a.length < 40)))) {
      const key = raw.toLowerCase();
      const entry = counts.get(key) || { name: raw.charAt(0).toUpperCase() + raw.slice(1), count: 0 };
      entry.count += 1;
      counts.set(key, entry);
    }
  }
  return Array.from(counts.values())
    .filter((e) => e.count >= 2)
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
    .slice(0, limit);
}
