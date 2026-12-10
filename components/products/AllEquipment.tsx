"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import { matchesQuery, type CatalogueItem } from "@/lib/catalogue";
import { inIndustry, industryBySlug } from "@/lib/industries";
import { MANUFACTURERS } from "@/lib/manufacturers";
import { cn } from "@/lib/utils";

interface Props {
  items: CatalogueItem[];
  categories: { slug: string; name: string }[];
  /** Serialisable summary; the matching patterns are looked up on the client. */
  industries: { slug: string; name: string; count: number }[];
  initial: { q: string; category: string; industry: string; brand: string };
}

/** Every product family in one list: global search plus category and industry filters, all kept in the URL. */
export default function AllEquipment({ items, categories, industries, initial }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [q, setQ] = useState(initial.q);
  const [category, setCategory] = useState(initial.category);
  const [industry, setIndustry] = useState(initial.industry);
  const [brand, setBrand] = useState(initial.brand);
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Reflect filters in the URL (replace, so typing does not flood history).
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const t = window.setTimeout(() => {
      const params = new URLSearchParams({ view: "all" });
      if (q.trim()) params.set("q", q.trim());
      if (category) params.set("category", category);
      if (industry) params.set("industry", industry);
      if (brand) params.set("brand", brand);
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    }, 250);
    return () => window.clearTimeout(t);
  }, [q, category, industry, brand, pathname, router]);

  const activeIndustry = industryBySlug(industry);
  const searched = useMemo(() => items.filter((i) => matchesQuery(i, q)), [items, q]);
  const byBrand = useMemo(() => (brand ? searched.filter((i) => i.manufacturerSlug === brand) : searched), [searched, brand]);
  const byIndustry = useMemo(
    () => (activeIndustry ? byBrand.filter((i) => inIndustry(i, activeIndustry)) : byBrand),
    [byBrand, activeIndustry],
  );
  const brandCounts = useMemo(() => {
    const m = new Map<string, number>();
    searched.forEach((i) => i.manufacturerSlug && m.set(i.manufacturerSlug, (m.get(i.manufacturerSlug) || 0) + 1));
    return m;
  }, [searched]);
  const brandOptions = MANUFACTURERS.filter((m) => brandCounts.has(m.slug));
  const results = category ? byIndustry.filter((i) => i.categorySlug === category) : byIndustry;

  const activeFilters = [
    category && { key: "category", label: categories.find((c) => c.slug === category)?.name || category, clear: () => setCategory("") },
    brand && { key: "brand", label: MANUFACTURERS.find((m) => m.slug === brand)?.name || brand, clear: () => setBrand("") },
    activeIndustry && { key: "industry", label: `Used in ${activeIndustry.name.toLowerCase()}`, clear: () => setIndustry("") },
  ].filter(Boolean) as { key: string; label: string; clear: () => void }[];

  const clearAll = () => {
    setQ("");
    setCategory("");
    setIndustry("");
    setBrand("");
  };

  // Rendered twice (desktop sidebar, phone disclosure). Each copy needs its own radio group
  // names: radios sharing a name form one group across the page, and the hidden copy would
  // otherwise untick the visible one.
  const filterPanel = (scope: "side" | "sheet") => (
    <div className="flex flex-col gap-7">
      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-foreground">Category</legend>
        <ul className="flex flex-col">
          {[{ slug: "", name: "All categories" }, ...categories].map((c) => {
            return (
              <li key={c.slug || "all"}>
                <label className="flex min-h-[40px] cursor-pointer items-center gap-3 rounded-md px-2 text-[15px] hover:bg-surface has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring">
                  <input
                    type="radio"
                    name={`${scope}-category`}
                    value={c.slug}
                    checked={category === c.slug}
                    onChange={() => setCategory(c.slug)}
                    className="h-4 w-4 accent-[hsl(var(--primary))]"
                  />
                  <span className={cn("flex-1", category === c.slug ? "font-semibold text-foreground" : "text-foreground/90")}>{c.name}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </fieldset>
      {brandOptions.length > 0 && (
        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-foreground">Manufacturer</legend>
          <ul className="flex flex-col">
            {[{ slug: "", name: "All manufacturers" }, ...brandOptions.map((m) => ({ slug: m.slug, name: m.name }))].map((m) => (
              <li key={m.slug || "all"}>
                <label className="flex min-h-[40px] cursor-pointer items-center gap-3 rounded-md px-2 text-[15px] hover:bg-surface has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring">
                  <input
                    type="radio"
                    name={`${scope}-brand`}
                    value={m.slug}
                    checked={brand === m.slug}
                    onChange={() => setBrand(m.slug)}
                    className="h-4 w-4 accent-[hsl(var(--primary))]"
                  />
                  <span className={cn("flex-1", brand === m.slug ? "font-semibold text-foreground" : "text-foreground/90")}>{m.name}</span>
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
      )}
      {industries.length > 0 && (
        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-foreground">Industry</legend>
          <ul className="flex flex-col">
            {[{ slug: "", name: "Any industry" }, ...industries].map((i) => (
              <li key={i.slug || "any"}>
                <label className="flex min-h-[40px] cursor-pointer items-center gap-3 rounded-md px-2 text-[15px] hover:bg-surface has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring">
                  <input
                    type="radio"
                    name={`${scope}-industry`}
                    value={i.slug}
                    checked={industry === i.slug}
                    onChange={() => setIndustry(i.slug)}
                    className="h-4 w-4 accent-[hsl(var(--primary))]"
                  />
                  <span className={cn("flex-1", industry === i.slug ? "font-semibold text-foreground" : "text-foreground/90")}>{i.name}</span>
                </label>
              </li>
            ))}
          </ul>
        </fieldset>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-8 md:py-10">
      {/* Live search */}
      <div role="search" className="relative max-w-2xl">
        <label htmlFor="all-search" className="sr-only">
          Search all equipment
        </label>
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <input
          id="all-search"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Product, model, manufacturer or application"
          autoComplete="off"
          className="h-12 w-full rounded-md border border-input bg-background pl-10 pr-11 text-[15px] placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:border-ring [&::-webkit-search-cancel-button]:hidden"
        />
        {q && (
          <button
            type="button"
            onClick={() => setQ("")}
            aria-label="Clear search"
            className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        )}
      </div>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:gap-10">
        <aside aria-label="Filters" className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-[96px]">{filterPanel("side")}</div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <p className="text-[15px] text-muted-foreground" aria-live="polite">
              {q.trim() ? (
                <>
                  Showing matches for <span className="font-medium text-foreground">&ldquo;{q.trim()}&rdquo;</span>
                </>
              ) : (
                "Showing all equipment"
              )}
              <span className="sr-only">
                {" "}
                ({results.length} {results.length === 1 ? "result" : "results"})
              </span>
            </p>
            <button
              type="button"
              onClick={() => setFiltersOpen((o) => !o)}
              aria-expanded={filtersOpen}
              aria-controls="mobile-filters"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-border px-3.5 text-sm font-semibold text-foreground lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden />
              Filters{activeFilters.length > 0 && ` (${activeFilters.length})`}
            </button>
          </div>

          <div id="mobile-filters" hidden={!filtersOpen} className="border-b border-border py-5 lg:hidden">
            {filterPanel("sheet")}
          </div>

          {activeFilters.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Active filters">
              {activeFilters.map((f) => (
                <li key={f.key}>
                  <button
                    type="button"
                    onClick={f.clear}
                    className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-surface px-3 text-sm text-foreground hover:border-primary/40"
                  >
                    {f.label}
                    <X className="h-3.5 w-3.5" aria-hidden />
                    <span className="sr-only">Remove filter</span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {results.length === 0 ? (
            <div className="mt-6 rounded-lg border border-dashed border-border bg-surface px-6 py-10 text-center">
              <p className="font-medium text-foreground">No equipment matches these filters.</p>
              <p className="mt-1 text-sm text-muted-foreground">Try a product name, a model number such as TKB-3000, or a manufacturer name.</p>
              <button type="button" onClick={clearAll} className="btn-outline mt-5 h-11 px-5 text-sm">
                Clear search and filters
              </button>
            </div>
          ) : (
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
              {results.map((item, i) => (
                <li key={item.id}>
                  <ProductCard
                    item={item}
                    showCategory={!category}
                    priority={i < 4}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
