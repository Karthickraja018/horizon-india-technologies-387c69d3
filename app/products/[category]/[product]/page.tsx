import { notFound, permanentRedirect } from "next/navigation";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import JsonLd from "@/components/common/JsonLd";
import InlineCtaBlock from "@/components/forms/InlineCtaBlock";
import ProductCard from "@/components/products/ProductCard";
import ProductFamilyClient from "@/components/products/ProductFamilyClient";
import { getCategories, getProductBySlug, getProducts } from "@/lib/api";
import { toCatalogueItem } from "@/lib/catalogue";
import { pageMetadata } from "@/lib/seo";
import { SITE_NAME, absoluteUrl } from "@/lib/site";
import { keySpecs } from "@/lib/specs";
import { findVariant } from "@/lib/variants";
import { toSlug } from "@/lib/utils";

type Params = { category: string; product: string };
type SearchParams = { variant?: string };

export async function generateMetadata({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const product = await getProductBySlug(params.product);
  if (!product) return {};
  const variant = searchParams.variant ? findVariant(product, searchParams.variant) : undefined;
  const model = variant?.modelName || product.model;
  const specs = keySpecs(variant?.specs || product.specs, 2)
    .map((s) => `${s.label}: ${s.value}`)
    .join(". ");
  const description =
    product.seo?.description ||
    [product.shortDescription || product.name, specs].filter(Boolean).join(" ").slice(0, 300);
  return pageMetadata({
    title: product.seo?.title || (model && !product.name.includes(model) ? `${product.name} ${model}` : product.name),
    description,
    // Every model URL (?variant=) canonicalises to the family page.
    path: `/products/${product.categorySlug || params.category}/${product.slug}`,
    image: product.seo?.ogImage || product.image || undefined,
  });
}

export default async function ProductPage({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const product = await getProductBySlug(params.product);
  if (!product) notFound();

  // One URL per product: a product reached under the wrong category moves to its own.
  if (product.categorySlug && product.categorySlug !== params.category) {
    const qs = searchParams.variant ? `?variant=${encodeURIComponent(searchParams.variant)}` : "";
    permanentRedirect(`/products/${product.categorySlug}/${product.slug}${qs}`);
  }

  const [categories, siblings] = await Promise.all([getCategories(), getProducts(product.categorySlug)]);
  const cat = categories.find((c) => c.slug === product.categorySlug);
  const path = `/products/${product.categorySlug}/${product.slug}`;

  // Same type first, then the rest of the category; instruments before accessory listings.
  const related = siblings
    .filter((p) => p.id !== product.id)
    .sort(
      (a, b) =>
        Number(b.subCategory === product.subCategory) - Number(a.subCategory === product.subCategory) ||
        Number(a.isAccessory) - Number(b.isAccessory),
    )
    .slice(0, 4)
    .map(toCatalogueItem);

  const brand = product.brand ? { "@type": "Brand", name: product.brand } : undefined;
  const structured = {
    "@context": "https://schema.org",
    "@type": product.variants.length > 1 ? "ProductGroup" : "Product",
    name: product.name,
    description: product.shortDescription || product.description,
    url: absoluteUrl(path),
    image: product.gallery.map((g) => g.src),
    category: Array.from(new Set([product.category, product.subCategory].filter(Boolean))).join(" > "),
    ...(brand ? { brand } : {}),
    ...(product.variants.length > 1
      ? {
          productGroupID: product.slug,
          hasVariant: product.variants.map((v) => ({
            "@type": "Product",
            name: `${product.name} ${v.modelName}`,
            model: v.modelName,
            sku: v.modelName,
            url: absoluteUrl(`${path}?variant=${toSlug(v.modelName)}`),
            ...(brand ? { brand } : {}),
            additionalProperty: keySpecs(v.specs, 4).map((s) => ({ "@type": "PropertyValue", name: s.label, value: s.value })),
          })),
        }
      : {
          model: product.variants[0]?.modelName || product.model || undefined,
          additionalProperty: keySpecs(product.variants[0]?.specs || product.specs, 4).map((s) => ({
            "@type": "PropertyValue",
            name: s.label,
            value: s.value,
          })),
        }),
    manufacturer: brand ? { "@type": "Organization", name: product.brand } : undefined,
    seller: { "@type": "Organization", name: SITE_NAME, url: absoluteUrl("/") },
  };

  return (
    <div className="mx-auto max-w-[1320px] px-4 pb-16 pt-6 sm:px-6 md:pt-8 lg:px-8">
      <JsonLd data={structured} />
      <div className="mb-6 md:mb-8">
        <Breadcrumbs
          currentPath={path}
          items={[
            { name: "Catalogue", href: "/products" },
            { name: cat?.name || product.category, href: `/products/${product.categorySlug}` },
            { name: product.name },
          ]}
        />
      </div>

      <ProductFamilyClient product={product} initialVariant={searchParams.variant} />

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="mt-16 border-t border-border pt-12 md:mt-20 md:pt-14">
          <h2 id="related-title" className="mb-6 font-heading text-2xl font-bold text-primary md:text-3xl">
            More in {cat?.name || product.category}
          </h2>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {related.map((item) => (
              <li key={item.id}>
                <ProductCard item={item} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-16 md:mt-20">
        <InlineCtaBlock
          title="Need help choosing a test method?"
          description="Share your sample type, throughput and target standard. We will recommend the right machine and accessories."
          primaryCta="Get a recommendation"
          secondaryCta="Call an engineer"
        />
      </div>
    </div>
  );
}
