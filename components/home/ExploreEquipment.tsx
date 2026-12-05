"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import ProductPhoto from "@/components/products/ProductPhoto";
import { ALL_PRODUCTS_ICON, categoryIcon } from "@/lib/categoryIcons";
import { cn } from "@/lib/utils";
import type { Category } from "@/types";
import type { CatalogueItem } from "@/components/home/HomeDiscovery";

const INITIAL_VISIBLE = 8;

interface ExploreEquipmentProps {
  categories: Category[];
  products: CatalogueItem[];
  /** "all" or a category slug. */
  filter: string;
  onFilterChange: (slug: string) => void;
}

function normalise(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function matches(item: CatalogueItem, terms: string[]) {
  if (terms.length === 0) return true;
  const haystack = normalise([item.name, item.subCategory, item.categoryName, ...item.models].filter(Boolean).join(" "));
  // Model numbers are often typed without separators ("TKB3000" for "TKB-3000").
  const compact = haystack.replace(/ /g, "");
  return terms.every((t) => haystack.includes(t) || compact.includes(t));
}

export default function ExploreEquipment({ categories, products, filter, onFilterChange }: ExploreEquipmentProps) {
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);

  const terms = useMemo(() => normalise(query).split(" ").filter(Boolean), [query]);
  const searched = useMemo(() => products.filter((p) => matches(p, terms)), [products, terms]);
  const results = filter === "all" ? searched : searched.filter((p) => p.categorySlug === filter);
  const activeCategory = categories.find((c) => c.slug === filter);

  // A new filter or search starts from the top of a short list again.
  useEffect(() => setExpanded(false), [filter, query]);

  const visible = expanded ? results : results.slice(0, INITIAL_VISIBLE);
  const scope = activeCategory ? activeCategory.name : "all categories";
  const AllIcon = ALL_PRODUCTS_ICON;

  return (
    <section id="explore" aria-labelledby="explore-title" className="scroll-mt-[88px] bg-background py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
          <div className="max-w-xl">
            <h2 id="explore-title" className="font-heading text-2xl md:text-[2rem] font-bold tracking-tight !text-primary">
              Explore our equipment
            </h2>
            <p className="mt-2 text-[15px] md:text-base text-muted-foreground">
              Choose a category or search by product name, type or model number.
            </p>
          </div>
          <div className="relative w-full md:w-[22rem] shrink-0">
            <label htmlFor="equipment-search" className="sr-only">
              Search equipment
            </label>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <input
              id="equipment-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search, e.g. Brinell or TKB-3000"
              autoComplete="off"
              className="h-12 w-full rounded-lg border border-border bg-background pl-10 pr-10 text-[15px] text-foreground placeholder:text-muted-foreground/80 focus-visible:outline-none focus-visible:border-hero-accent focus-visible:ring-2 focus-visible:ring-ring/30 [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            )}
          </div>
        </div>

        {/* Category cards */}
        <div role="group" aria-label="Filter by category" className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4 sm:gap-3">
          <CategoryCard
            icon={<AllIcon className="h-[18px] w-[18px]" aria-hidden />}
            name="All products"
            count={products.length}
            selected={filter === "all"}
            onSelect={() => onFilterChange("all")}
          />
          {categories.map((c) => {
            const Icon = categoryIcon(c.slug);
            return (
              <CategoryCard
                key={c.slug}
                icon={<Icon className="h-[18px] w-[18px]" aria-hidden />}
                name={c.name}
                count={c.productCount}
                selected={filter === c.slug}
                onSelect={() => onFilterChange(c.slug)}
              />
            );
          })}
        </div>

        {/* Listing */}
        <div className="mt-10 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-border pb-4">
          <p className="text-[15px] text-muted-foreground" aria-live="polite">
            <span className="font-semibold text-foreground tabular-nums">{results.length}</span>{" "}
            {results.length === 1 ? "product" : "products"} in {scope}
            {terms.length > 0 && (
              <>
                {" "}matching <span className="font-medium text-foreground">&ldquo;{query.trim()}&rdquo;</span>
              </>
            )}
          </p>
          <Link
            href={activeCategory ? `/products/${activeCategory.slug}` : "/products"}
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-hero-accent hover:text-hero-accent-hover rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {activeCategory ? `Open ${activeCategory.name} page` : "Open full catalogue"}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>

        {results.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-border bg-surface px-6 py-10 text-center">
            <p className="font-medium text-foreground">No products match &ldquo;{query.trim()}&rdquo; in {scope}.</p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              {filter !== "all" && searched.length > 0 && (
                <button
                  type="button"
                  onClick={() => onFilterChange("all")}
                  className="inline-flex min-h-[44px] items-center rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Search all categories ({searched.length})
                </button>
              )}
              <button
                type="button"
                onClick={() => setQuery("")}
                className="inline-flex min-h-[44px] items-center rounded-lg border border-border bg-background px-5 text-sm font-semibold text-primary hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Clear search
              </button>
            </div>
          </div>
        ) : (
          <>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 md:gap-5">
              {visible.map((p) => (
                <li key={p.id}>
                  <ProductCard item={p} />
                </li>
              ))}
            </ul>
            {results.length > INITIAL_VISIBLE && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setExpanded((v) => !v)}
                  aria-expanded={expanded}
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-border bg-background px-5 text-sm font-semibold text-primary hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {expanded ? "Show fewer" : `Show all ${results.length} products`}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

function CategoryCard({
  icon,
  name,
  count,
  selected,
  onSelect,
}: {
  icon: ReactNode;
  name: string;
  count: number;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        "flex min-h-[60px] items-center gap-2.5 sm:gap-3 rounded-lg border p-2.5 sm:p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        selected
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-background text-foreground hover:border-primary/30 hover:bg-surface",
      )}
    >
      <span
        className={cn(
          "flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-md",
          selected ? "bg-primary-foreground/10 text-primary-foreground" : "bg-surface text-hero-accent",
        )}
      >
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-[13px] sm:text-sm font-semibold leading-snug">{name}</span>
        <span className={cn("block text-xs tabular-nums mt-0.5", selected ? "text-primary-foreground/70" : "text-muted-foreground")}>
          {count} {count === 1 ? "product" : "products"}
        </span>
      </span>
    </button>
  );
}

function ProductCard({ item }: { item: CatalogueItem }) {
  const modelLine =
    item.models.length > 1 ? `${item.models.length} models` : item.models[0] && item.models[0] !== item.name ? item.models[0] : null;

  return (
    <Link
      href={`/products/${item.categorySlug}/${item.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-background transition-[border-color,box-shadow] duration-200 hover:border-primary/30 hover:shadow-[0_8px_24px_-12px_rgba(12,25,43,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <ProductPhoto src={item.image} alt="" sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 300px" className="border-b border-border" interactive />
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        {item.subCategory && <p className="mb-1 truncate text-xs font-medium text-hero-accent">{item.subCategory}</p>}
        <h3 className="font-heading text-sm sm:text-[15px] font-bold leading-snug !text-primary group-hover:!text-hero-accent transition-colors">
          {item.name}
        </h3>
        {modelLine && <p className="mt-1 truncate text-xs sm:text-sm text-muted-foreground">{modelLine}</p>}
      </div>
    </Link>
  );
}
