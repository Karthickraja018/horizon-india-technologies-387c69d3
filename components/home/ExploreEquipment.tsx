"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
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
 * The one place on the home page that presents the range: category tabs over one row of products
 * that scrolls sideways, with a View all button for the full list.
 * (It replaces a separate category-card section that listed the same categories twice.)
 */
export default function ExploreEquipment({ categories, curated, byCategory }: ExploreEquipmentProps) {
  const [filter, setFilter] = useState("popular"); // "popular" or a category slug
  const rowRef = useRef<HTMLUListElement>(null);
  const active = categories.find((c) => c.slug === filter);
  const items = active ? byCategory[active.slug] || [] : curated;

  const scrollRow = (dir: 1 | -1) => {
    const el = rowRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const viewAllHref = active ? `/products/${active.slug}` : "/products";
  const viewAllLabel = active ? `View all ${active.name.toLowerCase()}` : "View all equipment";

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

        <div className="mt-8 flex items-center justify-between gap-4 border-b border-border pb-4">
          <p className="max-w-xl text-[15px] text-muted-foreground" aria-live="polite">
            {active ? active.description || `Equipment in ${active.name.toLowerCase()}.` : "A selection from across our range."}
          </p>
          <div className="hidden shrink-0 gap-2 md:flex">
            <button
              type="button"
              onClick={() => scrollRow(-1)}
              aria-label="Scroll products left"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-primary transition-colors hover:border-primary/50 hover:bg-surface"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => scrollRow(1)}
              aria-label="Scroll products right"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-primary transition-colors hover:border-primary/50 hover:bg-surface"
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>

        {/* One row, scrolling sideways. Keyed by tab so it re-enters, card by card, after each choice. */}
        <ul
          key={filter}
          ref={rowRef}
          aria-label={active ? active.name : "Popular equipment"}
          className="scrollbar-none -mx-4 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-4 pb-2 sm:-mx-6 sm:gap-4 sm:px-6 lg:mx-0 lg:px-0"
        >
          {items.map((p, i) => (
            <li key={p.id} className="animate-rise-sm w-[15.5rem] shrink-0 snap-start sm:w-[17rem]" style={{ "--d": `${i * 45}ms` } as React.CSSProperties}>
              <ProductCard item={p} showCategory={!active} />
            </li>
          ))}
        </ul>

        <div className="mt-8 flex justify-center">
          <Link
            href={viewAllHref}
            className="group inline-flex h-12 items-center justify-center gap-2 rounded-md border border-primary/30 bg-background px-7 text-[15px] font-semibold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            {viewAllLabel}
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
