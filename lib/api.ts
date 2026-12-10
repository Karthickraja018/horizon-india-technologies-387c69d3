import type { PayloadProduct, PayloadCategory } from "@/types/payload";
import type { Product, Category, ProductVariant, ProductImage, Accessory } from "@/types";
import { builtInVariantRows, canonicalBrand, markVariation, mergeSpecs, normaliseSpecRows, unconfirmedLabels } from "@/lib/specs";
import { isAccessoryListing, tally, type CatalogueTally } from "@/lib/counts";
import { catalogueData } from "@/lib/catalogue-data";

type MediaLike = { url?: string | null; cloudinaryUrl?: string | null; alt?: string | null; width?: number | null; height?: number | null };

function isObject(v: unknown): v is Record<string, any> {
  return typeof v === "object" && v !== null;
}

function getMediaUrl(media: unknown): string {
  if (!media) return "";
  if (typeof media === "string") return media;
  if (!isObject(media)) return ""; // unpopulated id at this depth
  const m = media as MediaLike;
  return m.cloudinaryUrl || m.url || "";
}

function toImage(media: unknown, fallbackAlt: string): ProductImage | null {
  const src = getMediaUrl(media);
  if (!src) return null;
  const m = isObject(media) ? (media as MediaLike) : {};
  return { src, alt: m.alt || fallbackAlt, width: m.width ?? undefined, height: m.height ?? undefined };
}


function mapAccessory(a: any): Accessory | null {
  if (!isObject(a)) return null;
  return {
    id: String(a.id),
    name: a.name || "",
    category: a.category === "optional" ? "optional" : "standard",
    description: a.description || "",
    image: getMediaUrl(a.image),
  };
}

const textList = (items: any[] | null | undefined, key: string): string[] =>
  (items || [])
    .map((i) => (typeof i === "string" ? i : i?.[key]))
    .filter((s): s is string => typeof s === "string" && s.trim().length > 0)
    .map((s) => s.trim());

const EMPTY_TALLY: CatalogueTally = { listings: 0, instruments: 0, models: 0, accessoryListings: 0, accessoryItems: 0 };

export function mapCategory(
  payloadCategory: PayloadCategory,
  counts: CatalogueTally = EMPTY_TALLY,
  subCategories: { name: string; count: number }[] = [],
): Category {
  return {
    slug: payloadCategory.slug,
    name: payloadCategory.name,
    description: payloadCategory.description || "",
    icon: payloadCategory.icon || "Package",
    image: getMediaUrl(payloadCategory.heroImage),
    productCount: counts.listings,
    instrumentCount: counts.instruments,
    modelCount: counts.models,
    accessoryListingCount: counts.accessoryListings,
    seoTitle: payloadCategory.seoTitle || undefined,
    seoDescription: payloadCategory.seoDescription || undefined,
    subCategories,
  };
}

export function mapProduct(p: PayloadProduct): Product {
  const category = isObject(p.category) ? (p.category as PayloadCategory) : null;
  const rawVariants = ((p.variants as any[]) || [])
    .filter(isObject)
    .sort((a: any, b: any) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999));
  const modelCodes = [p.modelCode || "", ...rawVariants.map((v: any) => v.modelName || "")].filter(Boolean);
  const familySpecs = normaliseSpecRows(p.specTable, modelCodes);
  const hasModelSelector = rawVariants.length > 1;

  const familyUnconfirmed = unconfirmedLabels(p.specTable);
  const mergedSpecs = markVariation(
    rawVariants.map((v: any) => {
      const own = normaliseSpecRows(v.specTable, modelCodes);
      const withBuiltIns = [...own, ...builtInVariantRows(v, [...own, ...familySpecs])];
      return mergeSpecs(withBuiltIns, familySpecs, { modelName: v.modelName, hasModelSelector });
    }),
  );

  const variants: ProductVariant[] = rawVariants.map((v: any, i: number) => {
    const specs = mergedSpecs[i];
    const known = new Set(specs.map((r) => r.label));
    return {
      id: String(v.id),
      modelName: v.modelName || "",
      type: v.type || "",
      specs,
      unconfirmed: Array.from(new Set([...unconfirmedLabels(v.specTable), ...familyUnconfirmed])).filter((l) => !known.has(l)),
      shortDescription: v.shortDescription || "",
      features: textList(v.features, "feature"),
      standards: textList(v.standards, "standard"),
      images: ((v.images as any[]) || [])
        .map((img: any) => toImage(img?.media ?? img?.image, `${p.name} ${v.modelName || ""}`.trim()))
        .filter((x): x is ProductImage => Boolean(x)),
      accessories: ((v.accessories as any[]) || []).map(mapAccessory).filter((x): x is Accessory => Boolean(x)),
      pdfUrl: getMediaUrl(v.downloadablePDF) || undefined,
      displayOrder: v.displayOrder ?? undefined,
      featuredVariant: !!v.featuredVariant,
    };
  });

  const hero = toImage(p.heroImage, p.name);
  const gallery = [
    ...(hero ? [hero] : []),
    ...((p.galleryImages || []) as any[])
      .map((g) => toImage(g?.media, p.name))
      .filter((x): x is ProductImage => Boolean(x)),
  ].filter((img, i, all) => all.findIndex((o) => o.src === img.src) === i);

  return {
    id: String(p.id),
    name: p.name,
    model: p.modelCode || "",
    category: category?.name || "",
    categorySlug: category?.slug || "",
    subCategory: p.subCategory || "",
    slug: p.slug,
    image: hero?.src || "",
    imageAlt: hero?.alt,
    gallery,
    shortDescription: p.shortDescription || "",
    brand: canonicalBrand(p.brand),
    series: p.series || "",
    description: p.description || "",
    isFeatured: !!(p as any).isFeatured,
    isAccessory: isAccessoryListing(p.name, p.subCategory),
    features: textList(p.keyFeatures, "feature"),
    specs: mergeSpecs(familySpecs, [], { modelName: p.modelCode || undefined, hasModelSelector }),
    unconfirmed: familyUnconfirmed.filter((l) => !familySpecs.some((r) => r.label === l)),
    applications: (p.applications || "")
      .split("\n")
      .map((a) => a.trim())
      .filter(Boolean),
    standardsSupported: textList(p.standardsSupported, "standard"),
    variants,
    accessories: ((p.accessories as any[]) || []).map(mapAccessory).filter((x): x is Accessory => Boolean(x)),
    pdfUrl: getMediaUrl(p.pdf) || undefined,
    updatedAt: p.updatedAt || undefined,
    seo: {
      title: p.metaTitle || "",
      description: p.metaDescription || "",
      keywords: p.metaKeywords || "",
      ogImage: getMediaUrl(p.ogImage),
    },
  };
}

/** Categories that have at least one listing, with counts from lib/counts. */
export async function getCategories(): Promise<Category[]> {
  const { categories: all, products } = catalogueData();
  const members: Record<number, { isAccessory: boolean; variantCount: number }[]> = {};
  const subs: Record<number, Record<string, number>> = {};

  for (const p of products) {
    const catId = isObject(p.category) ? p.category.id : p.category;
    if (catId == null) continue;
    const isAccessory = isAccessoryListing(p.name || "", p.subCategory);
    (members[catId] ||= []).push({ isAccessory, variantCount: Array.isArray(p.variants) ? p.variants.length : 0 });
    if (p.subCategory && !isAccessory) {
      subs[catId] ||= {};
      subs[catId][p.subCategory] = (subs[catId][p.subCategory] || 0) + 1;
    }
  }

  return all
    .filter((c) => (members[c.id]?.length || 0) > 0 && c.status !== "draft")
    .sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999))
    .map((c) =>
      mapCategory(
        c,
        tally(members[c.id] || []),
        Object.entries(subs[c.id] || {})
          .map(([name, count]) => ({ name, count }))
          .sort((x, y) => y.count - x.count || x.name.localeCompare(y.name)),
      ),
    );
}

const mappedProducts = () => catalogueData().products.map(mapProduct);

export async function getProducts(categorySlug?: string): Promise<Product[]> {
  const mapped = mappedProducts();
  return categorySlug ? mapped.filter((p) => p.categorySlug === categorySlug) : mapped;
}

/** The product with this slug, or null when there is none (a real 404). */
export async function getProductBySlug(slug: string): Promise<Product | null> {
  const found = catalogueData().products.find((p) => p.slug === slug);
  return found ? mapProduct(found) : null;
}
