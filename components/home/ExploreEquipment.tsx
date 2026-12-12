import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductPhoto from "@/components/products/ProductPhoto";
import CatalogueSearch from "@/components/products/CatalogueSearch";
import { cn } from "@/lib/utils";
import type { CatalogueItem } from "@/lib/catalogue";
import type { Category } from "@/types";

interface ExploreEquipmentProps {
  categories: Category[];
  byCategory: Record<string, CatalogueItem[]>;
}

/**
 * The one place on the home page that presents the range. There are only a few categories, so all
 * of them are open at once: one block each, with a tile per machine type. A category with many
 * types takes the full width; small ones sit side by side.
 */
export default function ExploreEquipment({ categories, byCategory }: ExploreEquipmentProps) {
  // Most types first, so the narrow blocks end up next to each other.
  const blocks = categories
    .map((category) => ({ category, items: byCategory[category.slug] || [] }))
    .filter((b) => b.items.length > 0)
    .sort((a, b) => b.items.length - a.items.length);

  return (
    <section id="range" aria-labelledby="range-title" className="scroll-mt-[72px] bg-background py-14 md:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
          <div className="max-w-xl">
            <h2 id="range-title" className="font-heading text-3xl font-bold tracking-tight text-primary md:text-[2.5rem] md:leading-[1.05]">
              Our product range
            </h2>
            <p className="mt-2 text-[15px] text-muted-foreground md:text-base">Choose a machine type, or search the full catalogue.</p>
          </div>
          <CatalogueSearch id="home-search" placeholder="Search, e.g. Brinell or microscope" className="w-full shrink-0 md:w-[26rem]" />
        </div>

        <div className="mt-10 grid gap-x-10 gap-y-12 lg:grid-cols-2">
          {blocks.map(({ category, items }) => {
            const wide = items.length > 2;
            const headingId = `range-${category.slug}`;
            return (
              <div key={category.slug} className={cn("flex min-w-0 flex-col", wide && "lg:col-span-2")}>
                <div className="border-t-2 border-primary pt-4">
                  <h3 id={headingId} className="font-heading text-xl font-bold leading-tight text-primary md:text-2xl">
                    <Link href={`/products/${category.slug}`} className="rounded-sm hover:text-accent">
                      {category.name}
                    </Link>
                  </h3>
                  {category.description && (
                    <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">{category.description}</p>
                  )}
                </div>

                <ul
                  aria-labelledby={headingId}
                  className={cn(
                    "mt-auto grid gap-2 pt-5 sm:grid-cols-3 sm:gap-3",
                    wide && "md:grid-cols-4 lg:grid-cols-6",
                  )}
                >
                  {items.map((item) => (
                    <li key={item.id} className="min-w-0">
                      {/* A row on phones, so every type stays visible without a very long page. */}
                      <Link
                        href={item.href}
                        className="group flex h-full items-center gap-3 overflow-hidden rounded-md border border-border bg-card pr-3 transition-[border-color,box-shadow] duration-150 hover:border-primary/35 hover:shadow-card-hover sm:flex-col sm:items-stretch sm:gap-0 sm:pr-0"
                      >
                        <ProductPhoto
                          src={item.image}
                          alt=""
                          sizes="(max-width: 639px) 80px, (max-width: 1023px) 33vw, 200px"
                          className="w-20 shrink-0 sm:w-full sm:border-b sm:border-border"
                          inset="sm"
                        />
                        <span className="text-sm font-semibold leading-snug text-foreground group-hover:text-primary sm:p-3 [text-wrap:pretty]">
                          {item.name}
                        </span>
                      </Link>
                    </li>
                  ))}
                  <li className="min-w-0">
                    <Link
                      href={`/products/${category.slug}`}
                      className="group flex h-full min-h-12 items-center justify-center gap-2 rounded-md border border-primary/25 bg-surface px-3 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      View all<span className="sr-only"> in {category.name}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
                    </Link>
                  </li>
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
