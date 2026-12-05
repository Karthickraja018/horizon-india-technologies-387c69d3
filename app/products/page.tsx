import type { Metadata } from "next";
import Link from "next/link";
import ProductPhoto from "@/components/products/ProductPhoto";
import { ArrowRight, ChevronRight } from "lucide-react";
import { getCategories } from "@/lib/api";

export const metadata: Metadata = {
  title: "Products Catalogue | Horizon India Technologies",
  description:
    "Browse hardness testers, universal testing machines, impact testers, microscopes and profile projectors from Horizon India Technologies.",
};

export default async function ProductsPage() {
  const categories = await getCategories();
  const totalProducts = categories.reduce((sum, cat) => sum + (cat.productCount || 0), 0);

  return (
    <div className="bg-background min-h-screen pt-6 md:pt-10 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-6 md:mb-8">
          <ol className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-hero-accent transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                Home
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="w-3.5 h-3.5" />
            </li>
            <li className="text-foreground" aria-current="page">
              Catalogue
            </li>
          </ol>
        </nav>

        <header className="mb-10 md:mb-14 max-w-3xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.05] mb-4 md:mb-6">
            Equipment catalogue
          </h1>
          <p className="text-base md:text-xl text-muted-foreground leading-relaxed">
            {totalProducts} instruments across {categories.length} categories, from Brinell and Vickers hardness testers to
            digital microscopes. Pick a category, or jump straight to a product type.
          </p>
        </header>

        {categories.length === 0 ? (
          <div className="p-10 text-center border border-border rounded-xl">
            <p className="text-base font-medium text-foreground">The catalogue couldn&apos;t be loaded.</p>
            <p className="text-sm text-muted-foreground mt-1">Refresh the page, or call +91 97514 58300 for a product list.</p>
          </div>
        ) : (
          <ul className="grid lg:grid-cols-2 gap-4 md:gap-6">
            {categories.map((cat) => {
              const subs = cat.subCategories || [];
              return (
                <li key={cat.slug} className="group relative flex flex-col sm:flex-row bg-card border border-border rounded-xl overflow-hidden transition-[border-color,box-shadow] duration-200 hover:border-hero-accent/50 hover:shadow-card-hover">
                  <div className="shrink-0 sm:w-48 md:w-56 border-b sm:border-b-0 sm:border-r border-border">
                    <ProductPhoto
                      src={cat.image}
                      alt=""
                      sizes="(max-width: 640px) 100vw, 224px"
                      className="aspect-[16/9] sm:aspect-auto sm:h-full sm:min-h-[200px]"
                      interactive
                    />
                  </div>
                  <div className="flex flex-col flex-1 min-w-0 p-5 md:p-6">
                    <div className="flex items-baseline justify-between gap-4 mb-2">
                      <h2 className="text-xl md:text-2xl font-bold tracking-tight text-foreground">
                        <Link
                          href={`/products/${cat.slug}`}
                          className="after:absolute after:inset-0 after:content-[''] after:rounded-xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring group-hover:text-hero-accent transition-colors"
                        >
                          {cat.name}
                        </Link>
                      </h2>
                      <span className="shrink-0 text-sm text-muted-foreground tabular-nums">
                        {cat.productCount} {cat.productCount === 1 ? "product" : "products"}
                      </span>
                    </div>
                    {cat.description && <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{cat.description}</p>}

                    {subs.length > 1 && (
                      <ul className="relative z-10 flex flex-wrap gap-2 mt-4" aria-label={`${cat.name} product types`}>
                        {subs.map((s) => (
                          <li key={s.name}>
                            <Link
                              href={`/products/${cat.slug}?type=${encodeURIComponent(s.name)}`}
                              className="inline-flex items-center gap-1.5 min-h-[32px] px-3 rounded-full border border-border bg-background text-xs font-medium text-foreground hover:border-hero-accent hover:text-hero-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              {s.name}
                              <span className="text-muted-foreground">{s.count}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}

                    <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-hero-accent">
                      View {cat.name.toLowerCase()} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
