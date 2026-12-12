import { notFound, permanentRedirect } from "next/navigation";
import PageHeader from "@/components/common/PageHeader";
import JsonLd from "@/components/common/JsonLd";
import InlineCtaBlock from "@/components/forms/InlineCtaBlock";
import BrochureLink from "@/components/products/BrochureLink";
import ProductCard from "@/components/products/ProductCard";
import ProductPhoto from "@/components/products/ProductPhoto";
import QuoteButton from "@/components/products/QuoteButton";
import VariantBlock from "@/components/products/VariantBlock";
import { getProducts } from "@/lib/api";
import { toRangeItems } from "@/lib/catalogue";
import { pageMetadata } from "@/lib/seo";
import { buildRanges, productHref, type ProductRange } from "@/lib/ranges";
import { SITE_NAME, absoluteUrl } from "@/lib/site";

// `product` is the range's slug. A single product's slug redirects to its block on the range page.
type Params = { category: string; product: string };
type SearchParams = { variant?: string };

const nameList = new Intl.ListFormat("en", { style: "long", type: "conjunction" });

function summary(range: ProductRange): string {
  const names = range.products.map((p) => p.name);
  if (names.length === 1) return range.products[0].shortDescription || `${names[0]} from ${SITE_NAME}.`;
  return `We supply ${names.length} types in this range: ${nameList.format(names)}. Compare their technical specifications below, download the brochure, or ask us for a quotation.`;
}

async function findRange(params: Params) {
  const ranges = buildRanges(await getProducts());
  const range = ranges.find((r) => r.slug === params.product && r.categorySlug === params.category);
  return { ranges, range };
}

export async function generateMetadata({ params }: { params: Params }) {
  const { range } = await findRange(params);
  if (!range) return {};
  return pageMetadata({
    title: `${range.name}: Models and Specifications`,
    description: summary(range).slice(0, 300),
    path: range.href,
    image: range.products.find((p) => p.image)?.image,
  });
}

export default async function RangePage({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const { ranges, range } = await findRange(params);

  if (!range) {
    // Old product addresses, and ranges reached under the wrong category.
    const qs = searchParams.variant ? `?variant=${encodeURIComponent(searchParams.variant)}` : "";
    const moved = ranges.find((r) => r.slug === params.product);
    if (moved) permanentRedirect(`${moved.href}${qs}`);
    const product = ranges.flatMap((r) => r.products).find((p) => p.slug === params.product);
    if (product) permanentRedirect(productHref(product).replace("#", `${qs}#`));
    notFound();
  }

  const related = toRangeItems(ranges.filter((r) => r.categorySlug === range.categorySlug && r !== range).flatMap((r) => r.products));
  const several = range.products.length > 1;

  const structured = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: range.name,
    url: absoluteUrl(range.href),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: range.products.length,
      itemListElement: range.products.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Product",
          name: p.name,
          url: absoluteUrl(productHref(p)),
          description: p.shortDescription || p.description,
          image: p.image ? absoluteUrl(p.image) : undefined,
          model: p.isAccessory ? undefined : p.variants.map((v) => v.modelName).join(", ") || p.model || undefined,
        },
      })),
    },
  };

  return (
    <>
      <JsonLd data={structured} />
      <PageHeader
        crumbs={[{ name: "Catalogue", href: "/products" }, { name: range.category, href: `/products/${range.categorySlug}` }, { name: range.name }]}
        path={range.href}
        eyebrow={range.category}
        title={range.name}
        lead={summary(range)}
      >
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <QuoteButton productName={range.name} category={range.category} className="btn-primary h-11 px-5 text-sm">
            Request a quote
          </QuoteButton>
          <BrochureLink href={`/brochures/${range.slug}.pdf`} product={range.name} label={several ? "Download range brochure (PDF)" : undefined} />
        </div>
      </PageHeader>

      <div className="mx-auto max-w-[1320px] px-4 pb-16 pt-8 sm:px-6 md:pt-10 lg:px-8">
        {several && (
          <nav aria-labelledby="range-types" className="mb-10">
            <h2 id="range-types" className="mb-4 font-heading text-xl font-bold text-primary">
              Available in this range
            </h2>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
              {range.products.map((p) => (
                <li key={p.id}>
                  <a href={`#${p.slug}`} className="group flex h-full items-center gap-3 rounded-md border border-border bg-card p-2.5 hover:border-primary/40">
                    <ProductPhoto src={p.image} alt="" sizes="64px" inset="sm" className="h-16 w-16 shrink-0 rounded" />
                    <span className="min-w-0 text-sm font-semibold leading-snug text-foreground group-hover:text-primary">{p.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="flex flex-col gap-10">
          {range.products.map((p, i) => (
            <VariantBlock key={p.id} product={p} wanted={searchParams.variant} first={i === 0} />
          ))}
        </div>

        {related.length > 0 && (
          <section aria-labelledby="related-title" className="mt-16 border-t border-border pt-12 md:mt-20 md:pt-14">
            <h2 id="related-title" className="mb-6 font-heading text-2xl font-bold text-primary md:text-3xl">
              More in {range.category}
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
    </>
  );
}
