import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink, MapPin } from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import JsonLd from "@/components/common/JsonLd";
import ManufacturerLogo from "@/components/common/ManufacturerLogo";
import ProductCard from "@/components/products/ProductCard";
import InlineCtaBlock from "@/components/forms/InlineCtaBlock";
import QuoteButton from "@/components/products/QuoteButton";
import { getProducts } from "@/lib/api";
import { sortCatalogue, toCatalogueItem } from "@/lib/catalogue";
import { MANUFACTURERS, manufacturerBySlug, manufacturerForBrand } from "@/lib/manufacturers";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams() {
  return MANUFACTURERS.map((m) => ({ slug: m.slug }));
}

export function generateMetadata({ params }: { params: Params }) {
  const m = manufacturerBySlug(params.slug);
  if (!m) return {};
  const name = m.legalName ? `${m.legalName} (${m.name})` : m.name;
  return pageMetadata({
    title: `${name} Testing Equipment`,
    description: `${m.description} Supplied with installation and support from Horizon India Technologies, Karur and Coimbatore.`,
    path: `/manufacturers/${m.slug}`,
  });
}

export default async function ManufacturerPage({ params }: { params: Params }) {
  const m = manufacturerBySlug(params.slug);
  if (!m) notFound();

  // The manufacturer page still works without product data (e.g. CMS outage or no listings yet).
  const products = await getProducts().catch(() => []);
  const items = sortCatalogue(products.filter((p) => p.categorySlug && manufacturerForBrand(p.brand)?.slug === m.slug).map(toCatalogueItem));
  const title = m.legalName || m.name;

  const structured = {
    "@context": "https://schema.org",
    "@type": "Brand",
    name: m.name,
    ...(m.legalName ? { alternateName: m.legalName } : {}),
    description: m.description,
    url: absoluteUrl(`/manufacturers/${m.slug}`),
    ...(m.logo ? { logo: absoluteUrl(m.logo.src) } : {}),
  };

  return (
    <>
      <JsonLd data={structured} />
      <PageHeader
        crumbs={[{ name: "Manufacturers", href: "/manufacturers" }, { name: m.name }]}
        path={`/manufacturers/${m.slug}`}
        eyebrow="Manufacturer"
        title={title}
        lead={m.description}
      >
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="flex h-14 w-40 items-center justify-start">
            <ManufacturerLogo manufacturer={m} className="object-left" />
          </span>
          {m.location && (
            <p className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 text-accent" aria-hidden /> {m.location}
            </p>
          )}
          {m.website && (
            <a
              href={m.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-accent hover:text-accent-hover hover:underline underline-offset-2"
            >
              Manufacturer website <ExternalLink className="h-3.5 w-3.5" aria-hidden />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </PageHeader>

      <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 md:py-14 lg:px-8">
        {m.focus.length > 0 && (
          <ul className="mb-8 flex flex-wrap gap-2" aria-label="Product ranges">
            {m.focus.map((f) => (
              <li key={f} className="rounded-md border border-border bg-surface px-3 py-1.5 text-sm font-medium text-foreground">
                {f}
              </li>
            ))}
          </ul>
        )}

        {items.length > 0 ? (
          <section aria-labelledby="maker-products">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
              <h2 id="maker-products" className="font-heading text-2xl font-bold text-primary md:text-3xl">
                {m.name} equipment we supply
              </h2>
              <Link href={`/products?view=all&brand=${m.slug}`} className="group inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-accent hover:text-accent-hover">
                Search within {m.name}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </div>
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
              {items.map((item, i) => (
                <li key={item.id}>
                  <ProductCard item={item} showCategory priority={i < 4} />
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <section aria-labelledby="maker-none" className="rounded-lg border border-border bg-surface p-6 md:p-8">
            <h2 id="maker-none" className="font-heading text-xl font-bold text-primary md:text-2xl">
              Ask us about {m.name} equipment
            </h2>
            <p className="mt-2 max-w-2xl text-[15px] text-muted-foreground">
              Our online catalogue does not list {m.name} products yet. Tell us which model you need and we will send a quotation.
            </p>
            <QuoteButton className="btn-primary mt-5 h-11 px-5 text-sm">Request a {m.name} quote</QuoteButton>
          </section>
        )}

        <div className="mt-12 md:mt-16">
          <InlineCtaBlock
            title={`Need help choosing ${m.name} equipment?`}
            description="Tell us what you need to test. We will suggest a suitable model and send a quotation."
            primaryCta="Get a recommendation"
            secondaryCta="Call us"
          />
        </div>
      </div>
    </>
  );
}
