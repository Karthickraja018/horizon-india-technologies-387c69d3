import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import ProductPhoto from "@/components/products/ProductPhoto";
import CatalogueSearch from "@/components/products/CatalogueSearch";
import AllEquipment from "@/components/products/AllEquipment";
import JsonLd from "@/components/common/JsonLd";
import { getCategories, getProducts } from "@/lib/api";
import { catalogueStats, sortCatalogue, toCatalogueItem } from "@/lib/catalogue";
import { industriesWithCounts } from "@/lib/industries";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { cn } from "@/lib/utils";
import { categoryCounts } from "@/lib/counts";

type SearchParams = { view?: string; q?: string; category?: string; industry?: string };

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }) {
  const filtered = Boolean(searchParams.q || searchParams.category || searchParams.industry);
  return pageMetadata({
    title: searchParams.view === "all" ? "All Testing Equipment" : "Testing Equipment Catalogue",
    description:
      "Hardness testers, universal testing machines, impact testers, microscopes, digital microscopes and profile projectors. Search by product, model, brand, application or standard.",
    // Filtered and searched listings point search engines at the plain catalogue.
    path: "/products",
    noIndex: filtered,
  });
}

export default async function ProductsPage({ searchParams }: { searchParams: SearchParams }) {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);
  const items = sortCatalogue(products.filter((p) => p.categorySlug).map(toCatalogueItem));
  const stats = catalogueStats(products, categories);
  const showAll = searchParams.view === "all" || Boolean(searchParams.q || searchParams.category || searchParams.industry);

  const listStructured = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Equipment categories",
    itemListElement: categories.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      url: absoluteUrl(`/products/${c.slug}`),
    })),
  };

  return (
    <>
      <JsonLd data={listStructured} />
      <PageHeader
        crumbs={[{ name: "Catalogue" }]}
        path="/products"
        eyebrow="Catalogue"
        title="Testing and inspection equipment"
        lead={
          categories.length > 0
            ? `${stats.models} instrument models in ${stats.instruments} product families across ${stats.categories} categories${
                stats.accessoryListings > 0 ? `, plus ${stats.accessoryListings} accessory ranges` : ""
              }.`
            : undefined
        }
      >
        <nav aria-label="Catalogue view" className="mt-6">
          <ul className="inline-flex rounded-md border border-border bg-background p-1">
            {[
              { href: "/products", label: "By category", active: !showAll },
              { href: "/products?view=all", label: "All equipment", active: showAll },
            ].map((t) => (
              <li key={t.href}>
                <Link
                  href={t.href}
                  aria-current={t.active ? "page" : undefined}
                  className={cn(
                    "inline-flex h-10 items-center rounded px-4 text-sm font-semibold",
                    t.active ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-surface",
                  )}
                >
                  {t.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      {categories.length === 0 ? (
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-16">
          <div className="rounded-lg border border-border p-10 text-center">
            <p className="font-medium text-foreground">The catalogue could not be loaded.</p>
            <p className="mt-1 text-sm text-muted-foreground">Refresh the page, or call +91 97514 58300 for a product list.</p>
          </div>
        </div>
      ) : showAll ? (
        <AllEquipment
          items={items}
          categories={categories.map((c) => ({ slug: c.slug, name: c.name }))}
          industries={industriesWithCounts(items).map(({ slug, name, count }) => ({ slug, name, count }))}
          initial={{ q: searchParams.q || "", category: searchParams.category || "", industry: searchParams.industry || "" }}
        />
      ) : (
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <CatalogueSearch className="max-w-2xl" />

          <ul className="mt-8 md:mt-10 grid gap-4 md:gap-5 lg:grid-cols-2">
            {categories.map((cat, i) => {
              const subs = cat.subCategories || [];
              return (
                <li key={cat.slug} className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-[border-color,box-shadow] hover:border-primary/30 hover:shadow-card-hover sm:flex-row">
                  <div className="shrink-0 border-b border-border sm:w-56 sm:border-b-0 sm:border-r">
                    <ProductPhoto src={cat.image} alt="" sizes="(max-width: 640px) 100vw, 224px" className="aspect-[16/9] sm:aspect-auto sm:h-full sm:min-h-[200px]" priority={i < 2} />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col p-5 md:p-6">
                    <h2 className="font-heading text-xl font-bold tracking-tight text-primary">
                      <Link
                        href={`/products/${cat.slug}`}
                        className="rounded-sm after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-lg focus-visible:after:ring-2 focus-visible:after:ring-ring"
                      >
                        {cat.name}
                      </Link>
                    </h2>
                    <p className="mt-1 text-sm tabular-nums text-muted-foreground">
                      {categoryCounts(cat)}
                    </p>
                    {cat.description && <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-muted-foreground">{cat.description}</p>}

                    {subs.length > 1 && (
                      <ul className="relative z-10 mt-4 flex flex-wrap gap-2" aria-label={`${cat.name} product types`}>
                        {subs.map((s) => (
                          <li key={s.name}>
                            <Link
                              href={`/products/${cat.slug}?type=${encodeURIComponent(s.name)}`}
                              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-border bg-background px-3 text-sm text-foreground hover:border-primary/40"
                            >
                              {s.name}
                              <span className="tabular-nums text-muted-foreground">{s.count}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}

                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-accent" aria-hidden>
                      View range <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </>
  );
}
