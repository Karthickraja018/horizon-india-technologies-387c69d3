import type { MetadataRoute } from "next";
import { getCategories, getProducts } from "@/lib/api";
import { absoluteUrl } from "@/lib/site";
import { MANUFACTURERS } from "@/lib/manufacturers";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);
  const latest = products.reduce<string | undefined>((max, p) => (p.updatedAt && (!max || p.updatedAt > max) ? p.updatedAt : max), undefined);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1, lastModified: latest },
    { url: absoluteUrl("/products"), changeFrequency: "weekly", priority: 0.9, lastModified: latest },
    { url: absoluteUrl("/manufacturers"), changeFrequency: "monthly", priority: 0.8 },
    ...MANUFACTURERS.map((m) => ({ url: absoluteUrl(`/manufacturers/${m.slug}`), changeFrequency: "monthly" as const, priority: 0.6 })),
    { url: absoluteUrl("/services"), changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/services/calibration-services-chennai"), changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/about"), changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl("/contact"), changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/faq"), changeFrequency: "monthly", priority: 0.4 },
    { url: absoluteUrl("/privacy"), changeFrequency: "yearly", priority: 0.2 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((c) => ({
    url: absoluteUrl(`/products/${c.slug}`),
    changeFrequency: "weekly",
    priority: 0.8,
    lastModified: products
      .filter((p) => p.categorySlug === c.slug)
      .reduce<string | undefined>((max, p) => (p.updatedAt && (!max || p.updatedAt > max) ? p.updatedAt : max), undefined),
  }));

  // Model pages (?variant=) canonicalise to the family page, so only families are listed.
  const productRoutes: MetadataRoute.Sitemap = products
    .filter((p) => p.categorySlug)
    .map((p) => ({
      url: absoluteUrl(`/products/${p.categorySlug}/${p.slug}`),
      changeFrequency: "monthly",
      priority: p.isAccessory ? 0.5 : 0.7,
      lastModified: p.updatedAt,
    }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
