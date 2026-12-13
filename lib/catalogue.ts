import type { Category, Product } from "@/types";
import { tally } from "@/lib/counts";
import { extractStandardCodes } from "@/lib/utils";
import { buildRanges, productHref, type ProductRange } from "@/lib/ranges";

/** One product range, as listings, search and cards need it. Small enough to ship to the client. */
export interface CatalogueItem {
  id: string;
  name: string;
  slug: string;
  href: string;
  categorySlug: string;
  categoryName: string;
  subCategory?: string;
  image?: string;
  /** The range's variants, each linking to its block on the range page. */
  types: { name: string; href: string }[];
  /** Model names across the range's types (items, for accessory listings). */
  models: string[];
  /** Canonical standard codes, e.g. "ASTM E10". */
  standards: string[];
  applications: string[];
  isAccessory: boolean;
  isFeatured: boolean;
}

const unique = (values: (string | undefined)[]) => Array.from(new Set(values.filter((v): v is string => Boolean(v))));

export function toRangeItem(range: ProductRange): CatalogueItem {
  const { products } = range;
  const instruments = products.filter((p) => !p.isAccessory);
  const standardsText = products.flatMap((p) => [...p.standardsSupported, ...p.variants.flatMap((v) => v.standards)]).join(" ; ");
  return {
    id: `range-${range.slug}`,
    name: range.name,
    slug: range.slug,
    href: range.href,
    categorySlug: range.categorySlug,
    categoryName: range.category,
    subCategory: range.name,
    image: (instruments.find((p) => p.isFeatured && p.image) || products.find((p) => p.image))?.image,
    types: products.map((p) => ({ name: p.name, href: productHref(p) })),
    models: unique(products.flatMap((p) => (p.variants.length > 0 ? p.variants.map((v) => v.modelName) : [p.model]))),
    standards: extractStandardCodes(standardsText),
    applications: unique(instruments.flatMap((p) => p.applications)),
    isAccessory: instruments.length === 0,
    isFeatured: products.some((p) => p.isFeatured),
  };
}

export const toRangeItems = (products: Product[]): CatalogueItem[] => buildRanges(products).map(toRangeItem);

export function normaliseQuery(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

/**
 * Every term must appear in the item's name, models, type, category, applications or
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
      ...item.types.map((t) => t.name),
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
}

/** Site-wide numbers, defined in lib/counts so every page states the same figures. */
export function catalogueStats(products: Product[], categories: Category[]): CatalogueStats {
  const t = tally(products.map((p) => ({ isAccessory: p.isAccessory, variantCount: p.variants.length })));
  return {
    instruments: t.instruments,
    models: t.models,
    listings: t.listings,
    accessoryListings: t.accessoryListings,
    categories: categories.length,
  };
}

export interface CataloguePreviewGroup {
  category: Category;
  items: Product[];
}

/** Order the instruments in each category, starting with one from each range. */
export function curatedSelection(products: Product[], categories: Category[]): CataloguePreviewGroup[] {
  const ranges = buildRanges(products.filter((product) => !product.isAccessory));
  return categories
    .map((category) => {
      const categoryRanges = ranges.filter((range) => range.categorySlug === category.slug);
      const firstInEachRange = categoryRanges.map((range) => range.products[0]);
      const remaining = categoryRanges.flatMap((range) => range.products.slice(1));
      return { category, items: [...firstInEachRange, ...remaining] };
    })
    .filter((group) => group.items.length > 0);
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
