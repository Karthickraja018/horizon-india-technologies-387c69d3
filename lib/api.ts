import type { PayloadProduct, PayloadCategory } from "@/types/payload";
import type { Product, Category, ProductVariant, ProductImage, Accessory } from "@/types";
import { builtInVariantRows, canonicalBrand, mergeSpecs, normaliseSpecRows } from "@/lib/specs";

const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001").replace(/\/+$/, "");
const REVALIDATE = { next: { revalidate: 60 } } as const;

type MediaLike = { url?: string | null; cloudinaryUrl?: string | null; alt?: string | null; width?: number | null; height?: number | null };

function isObject(v: unknown): v is Record<string, any> {
  return typeof v === "object" && v !== null;
}

function getMediaUrl(media: unknown): string {
  if (!media) return "";
  if (typeof media === "string") return media;
  if (!isObject(media)) return ""; // unpopulated id at this depth
  const m = media as MediaLike;
  const url = m.cloudinaryUrl || m.url || "";
  return url.startsWith("/") ? `${API_URL}${url}` : url;
}

function toImage(media: unknown, fallbackAlt: string): ProductImage | null {
  const src = getMediaUrl(media);
  if (!src) return null;
  const m = isObject(media) ? (media as MediaLike) : {};
  return { src, alt: m.alt || fallbackAlt, width: m.width ?? undefined, height: m.height ?? undefined };
}

/** Accessory listings are product families too; they should not count or rank as instruments. */
export function isAccessoryListing(name: string, subCategory?: string | null): boolean {
  return /accessor/i.test(name) || /accessor/i.test(subCategory || "");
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

export function mapCategory(
  payloadCategory: PayloadCategory,
  productCount = 0,
  modelCount = 0,
  subCategories: { name: string; count: number }[] = [],
): Category {
  return {
    slug: payloadCategory.slug,
    name: payloadCategory.name,
    description: payloadCategory.description || "",
    icon: payloadCategory.icon || "Package",
    image: getMediaUrl(payloadCategory.heroImage),
    productCount,
    modelCount,
    seoTitle: payloadCategory.seoTitle || undefined,
    seoDescription: payloadCategory.seoDescription || undefined,
    subCategories,
  };
}

export function mapProduct(p: PayloadProduct): Product {
  const category = isObject(p.category) ? (p.category as PayloadCategory) : null;
  const familySpecs = normaliseSpecRows(p.specTable);
  const rawVariants = ((p.variants as any[]) || [])
    .filter(isObject)
    .sort((a: any, b: any) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999));
  const hasModelSelector = rawVariants.length > 1;

  const variants: ProductVariant[] = rawVariants.map((v: any) => {
    const own = normaliseSpecRows(v.specTable);
    const withBuiltIns = [...own, ...builtInVariantRows(v, [...own, ...familySpecs])];
    return {
      id: String(v.id),
      modelName: v.modelName || "",
      type: v.type || "",
      specs: mergeSpecs(withBuiltIns, familySpecs, { modelName: v.modelName, hasModelSelector }),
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
    applications: (p.applications || "")
      .split("\n")
      .map((a) => a.trim())
      .filter(Boolean),
    standardsSupported: textList(p.standardsSupported, "standard"),
    variants,
    accessories: ((p.accessories as any[]) || []).map(mapAccessory).filter((x): x is Accessory => Boolean(x)),
    pdfUrl: getMediaUrl(p.pdf) || undefined,
    updatedAt: p.updatedAt,
    seo: {
      title: p.metaTitle || "",
      description: p.metaDescription || "",
      keywords: p.metaKeywords || "",
      ogImage: getMediaUrl(p.ogImage),
    },
  };
}

/**
 * Categories that have at least one product, with counts derived from the product data:
 * product families, and models (a family without models counts as one).
 */
export async function getCategories(): Promise<Category[]> {
  try {
    const [catRes, prodRes] = await Promise.all([
      fetch(`${API_URL}/api/categories?depth=1&limit=100`, REVALIDATE),
      fetch(
        `${API_URL}/api/products?depth=0&limit=1000&select[category]=true&select[subCategory]=true&select[variants]=true`,
        REVALIDATE,
      ),
    ]);
    if (!catRes.ok) return [];

    const categories: PayloadCategory[] = (await catRes.json()).docs;
    const families: Record<number, number> = {};
    const models: Record<number, number> = {};
    const subs: Record<number, Record<string, number>> = {};

    if (prodRes.ok) {
      for (const p of (await prodRes.json()).docs as any[]) {
        const catId = isObject(p.category) ? p.category.id : p.category;
        if (catId == null) continue;
        families[catId] = (families[catId] || 0) + 1;
        models[catId] = (models[catId] || 0) + Math.max(Array.isArray(p.variants) ? p.variants.length : 0, 1);
        if (p.subCategory) {
          subs[catId] = subs[catId] || {};
          subs[catId][p.subCategory] = (subs[catId][p.subCategory] || 0) + 1;
        }
      }
    }

    return categories
      .filter((c) => (families[c.id] || 0) > 0 && c.status !== "draft")
      .sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999))
      .map((c) =>
        mapCategory(
          c,
          families[c.id] || 0,
          models[c.id] || 0,
          Object.entries(subs[c.id] || {})
            .map(([name, count]) => ({ name, count }))
            .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name)),
        ),
      );
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}

export async function getProducts(categorySlug?: string): Promise<Product[]> {
  try {
    const res = await fetch(`${API_URL}/api/products?depth=2&limit=1000&sort=name`, REVALIDATE);
    if (!res.ok) return [];
    const mapped: Product[] = (await res.json()).docs.map(mapProduct);
    return categorySlug ? mapped.filter((p) => p.categorySlug === categorySlug) : mapped;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const res = await fetch(
      `${API_URL}/api/products?where[slug][equals]=${encodeURIComponent(slug)}&depth=2&limit=1`,
      REVALIDATE,
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data.docs.length ? mapProduct(data.docs[0]) : null;
  } catch (error) {
    console.error("Error fetching product by slug:", error);
    return null;
  }
}
