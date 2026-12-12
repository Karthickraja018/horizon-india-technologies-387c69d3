/**
 * Product ranges, as grouped in lib/grouping.ts. The catalogue holds one record per machine type ("Computerised Vickers
 * Hardness Tester", "Vickers Hardness Tester", ...). On the site the types of one range
 * (their shared page, "Vickers Hardness Testers") are variants on a single page:
 * /products/<category>/<range>, with one block per type at #<product-slug>.
 */
import type { Product } from "@/types";
import { toSlug } from "@/lib/utils";

export interface ProductRange {
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  href: string;
  /** In the order of lib/grouping.ts. */
  products: Product[];
}

type Placed = Pick<Product, "categorySlug" | "subCategory" | "name" | "slug">;

const rangeName = (p: Placed) => p.subCategory || p.name;

export function rangeHref(p: Placed): string {
  return `/products/${p.categorySlug}/${toSlug(rangeName(p))}`;
}

/** Where one product type is shown: its block on the range page. */
export function productHref(p: Placed): string {
  return `${rangeHref(p)}#${p.slug}`;
}

export function buildRanges(products: Product[]): ProductRange[] {
  const byHref = new Map<string, ProductRange>();
  for (const p of products.filter((x) => x.categorySlug)) {
    const href = rangeHref(p);
    let range = byHref.get(href);
    if (!range) {
      range = { slug: toSlug(rangeName(p)), name: rangeName(p), category: p.category, categorySlug: p.categorySlug, href, products: [] };
      byHref.set(href, range);
    }
    range.products.push(p);
  }
  return Array.from(byHref.values());
}
