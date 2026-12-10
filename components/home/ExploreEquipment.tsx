"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import CatalogueSearch from "@/components/products/CatalogueSearch";
import { cn } from "@/lib/utils";
import type { CatalogueItem } from "@/lib/catalogue";
import type { Category } from "@/types";

interface ExploreEquipmentProps {
  categories: Category[];
  /** One instrument per category, shown under "Popular". */
  curated: CatalogueItem[];
  byCategory: Record<string, CatalogueItem[]>;
}

/**
 * The one place on the home page that presents the range: category tabs over a product grid.
 * (It replaces a separate category-card section that listed the same categories twice.)
 */
export default function ExploreEquipment({ categories, curated, byCategory }: ExploreEquipmentProps) {
  const [filter, setFilter] = useState("popular"); // "popular" or a category slug
  const active = categories.find((c) => c.slug === filter);
  const items = active ? byCategory[active.slug] || [] : curated;

  const tabs = [{ slug: "popular", name: "Popular" }, ...categories.map((c) => ({ slug: c.slug, name: c.name }))];

  return (
    <section id="range" aria-labelledby="range-title" className="scroll-mt-[72px] bg-background py-14 md:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
          <div className="max-w-xl">
            <h2 id="range-title" className="font-heading text-3xl font-bold tracking-tight text-primary md:text-[2.5rem] md:leading-[1.05]">
              Our product range
            </h2>
            <p className="mt-2 text-[15px] text-muted-foreground md:text-base">Pick a category, or search the full catalogue.</p>
          </div>
          <CatalogueSearch id="home-search" placeholder="Search, e.g. Brinell or microscope" className="w-full shrink-0 md:w-[26rem]" />
        </div>

        <div role="group" aria-label="Show equipment from" className="scrollbar-none -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-wrap lg:px-0">
          {tabs.map((t) => {
            const on = filter === t.slug;
            return (
              <button
                key={t.slug}
                type="button"
                onClick={() => setFilter(t.slug)}
                aria-pressed={on}
                className={cn(
                  "inline-flex h-11 shrink-0 items-center gap-2 rounded-md border px-4 text-[15px] font-medium transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.97]",
                  on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-foreground hover:border-primary/40 hover:bg-surface",
                )}
              >
                {t.name}
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-border pb-4">
          <p className="max-w-xl text-[15px] text-muted-foreground" aria-live="polite">
            {active ? active.description || `Equipment in ${active.name.toLowerCase()}.` : "A selection from across our range."}
          </p>
          <Link
            href={active ? `/products/${active.slug}` : "/products"}
            className="group inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-accent hover:text-accent-hover"
          >
            {active ? `All ${active.name.toLowerCase()}` : "Full catalogue"}
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>

        {/* Keyed by tab so the grid re-enters, card by card, after each choice */}
        <ul key={filter} className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
          {items.map((p, i) => (
            <li key={p.id} className="animate-rise-sm" style={{ "--d": `${i * 45}ms` } as React.CSSProperties}>
              <ProductCard item={p} showCategory={!active} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
