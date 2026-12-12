import raw from "@/content/catalogue.json";
import { unbranded } from "@/lib/unbranded";
import { GROUPS } from "@/lib/grouping";
import type { PayloadCategory, PayloadProduct } from "@/types/payload";

/**
 * The catalogue lives in content/catalogue.json (built from the product spreadsheets by
 * scripts/build_catalogue.py) and its photos in public/images/products. This module turns that
 * file into the record shapes lib/api.ts maps, so the rest of the site never knows where the data
 * comes from. Everything is computed once per server process.
 */

interface RawProduct {
  name: string;
  subCategory?: string;
  series?: string;
  modelCode?: string;
  isFeatured?: boolean;
  shortDescription?: string;
  description?: string;
  applications?: string[];
  keyFeatures?: string[];
  standardsSupported?: string[];
  specTable?: { label: string; value: string }[];
  heroImage?: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
}
interface RawVariant {
  product: string;
  modelName: string;
  type?: string;
  displayOrder?: number;
  featuredVariant?: boolean;
  shortDescription?: string;
  features?: string[];
  standards?: string[];
  specTable?: { label: string; value: string }[];
  majorLoads?: string;
  minorLoads?: string;
  resolution?: string;
}
interface RawAccessory {
  name: string;
  category?: string;
  description?: string;
  products?: string[];
  variants?: { product: string; modelName: string }[];
}

const data = unbranded(raw, ["brand", "heroImage"]) as unknown as {
  products: RawProduct[];
  variants: RawVariant[];
  accessories: RawAccessory[];
};

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const photo = (file: string | undefined, alt: string) => (file ? { url: `/images/products/${file}`, alt } : null);

function build() {
  const categories: PayloadCategory[] = GROUPS.map((g, i) => ({
    id: i + 1,
    name: g.name,
    slug: slugify(g.name),
    description: g.description,
    icon: g.icon,
    status: "active",
    sortOrder: i + 1,
    heroImage: null,
    updatedAt: "",
    createdAt: "",
  }));
  // Where lib/grouping.ts puts each product, and in what order.
  const places = new Map(
    GROUPS.flatMap((g, i) => g.pages.flatMap((page) => page.products.map((name) => ({ name, category: categories[i], page: page.name })))).map(
      (place, order) => [place.name, { ...place, order }],
    ),
  );

  const accessoryRow = (a: RawAccessory, id: number) => ({
    id,
    name: a.name,
    category: a.category === "optional" ? "optional" : "standard",
    description: a.description || "",
  });
  const accessories = data.accessories.map((a, i) => ({ raw: a, row: accessoryRow(a, i + 1) }));

  const products: PayloadProduct[] = data.products.map((p, i) => {
    const place = places.get(p.name);
    if (!place) throw new Error(`lib/grouping.ts: product "${p.name}" is not listed on any page`);
    const { category } = place;

    const variants = data.variants
      .filter((v) => v.product === p.name)
      .map((v, j) => ({
        id: (i + 1) * 1000 + j + 1,
        modelName: v.modelName,
        type: v.type,
        displayOrder: v.displayOrder,
        featuredVariant: v.featuredVariant,
        shortDescription: v.shortDescription,
        features: (v.features || []).map((feature) => ({ feature })),
        standards: (v.standards || []).map((standard) => ({ standard })),
        specTable: v.specTable || [],
        majorLoads: v.majorLoads,
        minorLoads: v.minorLoads,
        resolution: v.resolution,
        accessories: accessories
          .filter((a) => (a.raw.variants || []).some((x) => x.product === p.name && x.modelName === v.modelName))
          .map((a) => a.row),
      }));

    // Accessories attached to the family (not to one model) are listed on the family page.
    const familyAccessories = accessories
      .filter((a) => (a.raw.products || []).includes(p.name) && !(a.raw.variants || []).some((x) => x.product === p.name))
      .map((a) => a.row);

    const heroImage = photo(p.heroImage, p.name);
    // The category's picture is its first listed product that has one (featured products first).
    if (heroImage && !category.heroImage && p.isFeatured) category.heroImage = heroImage as never;

    return {
      id: i + 1,
      name: p.name,
      category,
      subCategory: place.page,
      // The spreadsheet's own type, which marks accessory listings.
      sheetType: p.subCategory,
      modelCode: p.modelCode,
      slug: slugify(p.name),
      heroImage: heroImage as never,
      shortDescription: p.shortDescription,
      description: p.description,
      series: p.series,
      applications: (p.applications || []).join("\n"),
      keyFeatures: (p.keyFeatures || []).map((feature) => ({ feature })),
      standardsSupported: (p.standardsSupported || []).map((standard) => ({ standard })),
      specTable: p.specTable || [],
      variants,
      accessories: familyAccessories,
      isFeatured: p.isFeatured,
      metaTitle: p.metaTitle,
      metaDescription: p.metaDescription,
      metaKeywords: p.metaKeywords,
      updatedAt: "",
      createdAt: "",
    } as unknown as PayloadProduct;
  });

  // Categories without a featured product fall back to any product photo.
  for (const p of products) {
    const c = p.category as PayloadCategory;
    if (!c.heroImage && p.heroImage) c.heroImage = p.heroImage as never;
  }

  // Duplicate slugs would make two products share a URL: fail the build instead.
  const seen = new Set<string>();
  for (const p of products) {
    if (seen.has(p.slug)) throw new Error(`catalogue.json: two products share the URL slug "${p.slug}"`);
    seen.add(p.slug);
  }

  products.sort((a, b) => places.get(a.name)!.order - places.get(b.name)!.order);
  return { categories, products };
}

let cached: ReturnType<typeof build> | undefined;
export const catalogueData = () => (cached ||= build());
