import type { MetadataRoute } from "next";
import { getCategories, getProducts } from "@/lib/api";
import { absoluteUrl } from "@/lib/site";
import { buildRanges } from "@/lib/ranges";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);
  const latest = products.reduce<string | undefined>((max, p) => (p.updatedAt && (!max || p.updatedAt > max) ? p.updatedAt : max), undefined);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1, lastModified: latest },
    { url: absoluteUrl("/products"), changeFrequency: "weekly", priority: 0.9, lastModified: latest },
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

  // One page per product range; its variants are blocks on that page.
  const productRoutes: MetadataRoute.Sitemap = buildRanges(products).map((r) => ({
    url: absoluteUrl(r.href),
    changeFrequency: "monthly",
    priority: r.products.every((p) => p.isAccessory) ? 0.5 : 0.7,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
