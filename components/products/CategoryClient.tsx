"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import ProductPhoto from "@/components/products/ProductPhoto";
import { ArrowRightLeft, Check, ChevronDown, Layers, SlidersHorizontal, X } from "lucide-react";
import InlineCtaBlock from "@/components/forms/InlineCtaBlock";
import { cn, extractStandardCodes } from "@/lib/utils";

const MAX_COMPARE = 3;
const STANDARDS_PREVIEW = 8;

type Facet = { value: string; count: number };

function countBy(values: string[][]): Facet[] {
  const counts = new Map<string, number>();
  values.forEach((list) => list.forEach((v) => counts.set(v, (counts.get(v) || 0) + 1)));
  return Array.from(counts, ([value, count]) => ({ value, count })).sort(
    (a, b) => b.count - a.count || a.value.localeCompare(b.value, undefined, { numeric: true }),
  );
}

export default function CategoryClient({
  category,
  products,
  initialType,
}: {
  category: any;
  products: any[];
  /** Pre-selected product type from ?type= (e.g. links from the catalogue page). */
  initialType?: string;
}) {
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [activeSub, setActiveSub] = useState(() =>
    initialType && products.some((p) => p.subCategory === initialType) ? initialType : "All",
  );
  const [selectedStandards, setSelectedStandards] = useState<string[]>([]);
  const [showAllStandards, setShowAllStandards] = useState(false);
  const [mobileStandardsOpen, setMobileStandardsOpen] = useState(false);

  // Normalised standard codes per product ("ASTM E-10" and "ASTM E10" are the same filter).
  const productStandards = useMemo(
    () => new Map(products.map((p) => [p.id, extractStandardCodes((p.standardsSupported || []).join(" ; "))])),
    [products],
  );

  const subCategories = useMemo(() => {
    const facets = countBy(products.map((p) => (p.subCategory ? [p.subCategory] : [])));
    return facets.sort((a, b) => a.value.localeCompare(b.value));
  }, [products]);
  const showSubFilter = subCategories.length > 1;

  const standards = useMemo(() => countBy(products.map((p) => productStandards.get(p.id) || [])), [products, productStandards]);
  const visibleStandards = showAllStandards ? standards : standards.slice(0, STANDARDS_PREVIEW);

  const filteredProducts = products.filter((p) => {
    if (activeSub !== "All" && p.subCategory !== activeSub) return false;
    if (selectedStandards.length > 0) {
      const codes = productStandards.get(p.id) || [];
      if (!selectedStandards.some((s) => codes.includes(s))) return false;
    }
    return true;
  });

  const hasFilters = activeSub !== "All" || selectedStandards.length > 0;
  const clearFilters = () => {
    setActiveSub("All");
    setSelectedStandards([]);
  };
  const toggleStandard = (std: string) =>
    setSelectedStandards((prev) => (prev.includes(std) ? prev.filter((s) => s !== std) : [...prev, std]));
  const toggleCompare = (id: string) =>
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < MAX_COMPARE ? [...prev, id] : prev,
    );

  const subFacets = [{ value: "All", count: products.length }, ...subCategories];

  // Keep the selected chip visible in the horizontal rail (e.g. after a ?type= deep link).
  const railRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const chip = railRef.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
    const rail = railRef.current;
    if (chip && rail) rail.scrollTo({ left: chip.offsetLeft - 16, behavior: "smooth" });
  }, [activeSub]);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-12 pt-6 pb-16 md:pt-10">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-6 md:mb-8">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <li>
            <Link href="/" className="hover:text-hero-accent transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              Home
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href="/products" className="hover:text-hero-accent transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              Catalogue
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="text-foreground" aria-current="page">
            {category.name}
          </li>
        </ol>
      </nav>

      <header className="mb-6 md:mb-12 max-w-3xl">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-3 md:mb-4">{category.name}</h1>
        {category.description && <p className="text-base md:text-lg text-muted-foreground leading-relaxed">{category.description}</p>}
      </header>

      {/* Phones & tablets: sticky chip rail, standards in a collapsible panel */}
      <div className="lg:hidden sticky top-[88px] z-30 -mx-4 sm:-mx-6 mb-5 bg-background/95 backdrop-blur border-y border-border">
        <div ref={railRef} className="relative flex items-center gap-2 px-4 sm:px-6 py-2.5 overflow-x-auto scrollbar-none" role="toolbar" aria-label="Filter products">
          {showSubFilter &&
            subFacets.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setActiveSub(f.value)}
                aria-pressed={activeSub === f.value}
                className={cn(
                  "shrink-0 inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  activeSub === f.value
                    ? "bg-foreground border-foreground text-background"
                    : "bg-background border-border text-foreground hover:border-hero-accent/60",
                )}
              >
                {f.value}
                <span className={cn("text-xs tabular-nums", activeSub === f.value ? "text-background/70" : "text-muted-foreground")}>{f.count}</span>
              </button>
            ))}
          {standards.length > 0 && (
            <button
              type="button"
              onClick={() => setMobileStandardsOpen((o) => !o)}
              aria-expanded={mobileStandardsOpen}
              aria-controls="mobile-standards"
              className={cn(
                "shrink-0 inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                selectedStandards.length > 0 ? "border-hero-accent text-hero-accent bg-hero-accent/5" : "border-border text-foreground bg-background",
              )}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden />
              Standards{selectedStandards.length > 0 && ` (${selectedStandards.length})`}
              <ChevronDown className={cn("w-3.5 h-3.5 transition-transform", mobileStandardsOpen && "rotate-180")} aria-hidden />
            </button>
          )}
        </div>
        {mobileStandardsOpen && (
          <div id="mobile-standards" className="px-4 sm:px-6 pb-4 max-h-[45vh] overflow-y-auto">
            <div className="flex flex-wrap gap-2">
              {standards.map((s) => {
                const on = selectedStandards.includes(s.value);
                return (
                  <button
                    key={s.value}
                    type="button"
                    onClick={() => toggleStandard(s.value)}
                    aria-pressed={on}
                    className={cn(
                      "inline-flex items-center gap-1.5 h-9 px-3 rounded-full border text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      on ? "bg-hero-accent border-hero-accent text-white" : "bg-background border-border text-foreground",
                    )}
                  >
                    {s.value}
                    <span className={on ? "text-white/80" : "text-muted-foreground"}>{s.count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-10 items-start">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-64 shrink-0 sticky top-28 space-y-8 max-h-[calc(100vh-8rem)] overflow-y-auto pr-1" aria-label="Filters">
          {showSubFilter && (
            <section>
              <h2 className="text-sm font-semibold text-foreground mb-3">Product type</h2>
              <ul className="flex flex-col gap-1">
                {subFacets.map((f) => (
                  <li key={f.value}>
                    <button
                      type="button"
                      onClick={() => setActiveSub(f.value)}
                      aria-pressed={activeSub === f.value}
                      className={cn(
                        "w-full flex items-center justify-between gap-3 text-left px-3 py-2 rounded-md text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        activeSub === f.value ? "bg-muted text-foreground font-semibold" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                      )}
                    >
                      <span>{f.value === "All" ? "All products" : f.value}</span>
                      <span className="text-xs tabular-nums text-muted-foreground">{f.count}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {standards.length > 0 && (
            <section className={cn(showSubFilter && "border-t border-border pt-8")}>
              <h2 className="text-sm font-semibold text-foreground mb-3">Test standard</h2>
              <ul className="flex flex-col gap-0.5">
                {visibleStandards.map((s) => {
                  const on = selectedStandards.includes(s.value);
                  return (
                    <li key={s.value}>
                      <button
                        type="button"
                        onClick={() => toggleStandard(s.value)}
                        aria-pressed={on}
                        className="group w-full flex items-center gap-3 px-1 py-1.5 rounded-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <span
                          className={cn(
                            "w-4 h-4 rounded-sm border flex items-center justify-center transition-colors shrink-0",
                            on ? "border-hero-accent bg-hero-accent text-white" : "border-border group-hover:border-hero-accent",
                          )}
                        >
                          {on && <Check className="w-3 h-3 stroke-[3]" />}
                        </span>
                        <span className={cn("flex-1 text-sm", on ? "text-foreground font-semibold" : "text-muted-foreground group-hover:text-foreground")}>
                          {s.value}
                        </span>
                        <span className="text-xs tabular-nums text-muted-foreground">{s.count}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              {standards.length > STANDARDS_PREVIEW && (
                <button
                  type="button"
                  onClick={() => setShowAllStandards((v) => !v)}
                  className="mt-3 text-sm font-semibold text-hero-accent hover:text-hero-accent-hover rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {showAllStandards ? "Show fewer" : `Show all ${standards.length} standards`}
                </button>
              )}
            </section>
          )}
        </aside>

        {/* Results */}
        <div className="flex-1 min-w-0 w-full">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 md:mb-5" aria-live="polite">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{filteredProducts.length}</span> {filteredProducts.length === 1 ? "product" : "products"}
              {activeSub !== "All" && <> in {activeSub}</>}
              {selectedStandards.length > 0 && <> meeting {selectedStandards.join(" or ")}</>}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1 min-h-[36px] text-sm font-semibold text-hero-accent hover:text-hero-accent-hover rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="w-3.5 h-3.5" aria-hidden /> Clear filters
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="p-10 text-center bg-card border border-border rounded-xl">
              <p className="text-base text-foreground font-medium">No products match these filters.</p>
              <p className="text-sm text-muted-foreground mt-1">Remove a standard or choose another product type.</p>
              <button type="button" onClick={clearFilters} className="mt-5 btn-outline text-sm px-5 py-2.5">
                Clear filters
              </button>
            </div>
          ) : (
            <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-5">
              {filteredProducts.map((product) => (
                <li key={product.id}>
                  <ProductCard
                    product={product}
                    compared={compareIds.includes(product.id)}
                    compareDisabled={!compareIds.includes(product.id) && compareIds.length >= MAX_COMPARE}
                    onToggleCompare={() => toggleCompare(product.id)}
                  />
                </li>
              ))}
            </ul>
          )}

          <div className="mt-12 md:mt-16">
            <InlineCtaBlock
              title="Not sure which model fits your lab?"
              description="Tell us your test standard, sample type and daily volume. We'll shortlist the right configuration."
              primaryCta="Get a recommendation"
              secondaryCta="Call an engineer"
            />
          </div>
        </div>
      </div>

      {/* Compare tray (sits above the mobile action bar on phones) */}
      {compareIds.length > 0 && (
        <div className="fixed inset-x-0 bottom-[76px] md:bottom-0 z-40 p-3 md:p-4">
          <div className="container mx-auto px-0 md:px-8">
            <div className="bg-foreground text-background rounded-xl shadow-2xl p-3 md:p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <ArrowRightLeft className="w-5 h-5 shrink-0" aria-hidden />
                <p className="text-sm min-w-0 text-background">
                  <span className="font-semibold">Compare</span>{" "}
                  <span className="text-background/70">
                    {compareIds.length} of {MAX_COMPARE}
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-1 sm:gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setCompareIds([])}
                  className="px-3 py-2 text-sm font-medium text-background/80 hover:text-background rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background"
                >
                  Clear
                </button>
                <Link
                  href={`/products/compare?ids=${compareIds.join(",")}`}
                  aria-disabled={compareIds.length < 2}
                  tabIndex={compareIds.length < 2 ? -1 : undefined}
                  className={cn(
                    "inline-flex items-center justify-center rounded-md bg-background px-4 sm:px-6 py-2.5 text-sm font-semibold text-foreground hover:bg-background/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background",
                    compareIds.length < 2 && "pointer-events-none opacity-60",
                  )}
                >
                  {compareIds.length < 2 ? "Pick one more" : "Compare now"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProductCard({
  product,
  compared,
  compareDisabled,
  onToggleCompare,
}: {
  product: any;
  compared: boolean;
  compareDisabled: boolean;
  onToggleCompare: () => void;
}) {
  const href = `/products/${product.categorySlug}/${product.slug}`;
  const variantCount = product.variants?.length || 0;
  const specs = Object.entries(product.specifications || {}).slice(0, 3) as [string, string][];

  return (
    <article
      className={cn(
        "group relative h-full bg-card border rounded-xl overflow-hidden flex flex-row sm:flex-col transition-[border-color,box-shadow] duration-200",
        compared ? "border-hero-accent ring-1 ring-hero-accent" : "border-border hover:border-hero-accent/40 hover:shadow-card-hover",
      )}
    >
      {/* Square thumbnail on phones, wide panel from sm up */}
      <div className="relative w-28 shrink-0 self-stretch sm:w-full">
        <ProductPhoto
          src={product.image}
          alt=""
          sizes="(max-width: 640px) 112px, (max-width: 1280px) 50vw, 33vw"
          className="h-full aspect-square sm:h-auto sm:aspect-[4/3]"
          inset="sm"
          interactive
        />
        {variantCount > 1 && (
          <span className="hidden sm:inline-flex absolute bottom-3 left-3 items-center gap-1.5 px-2.5 py-1 rounded-md bg-background/90 text-xs font-medium text-foreground border border-border/60">
            <Layers className="w-3.5 h-3.5 text-muted-foreground" aria-hidden />
            {variantCount} models
          </span>
        )}
      </div>

      <div className="flex flex-col flex-1 min-w-0 p-4 sm:p-5 sm:border-t sm:border-border">
        {product.subCategory && <p className="text-xs font-medium text-hero-accent mb-1 truncate">{product.subCategory}</p>}
        <h2 className="text-[15px] sm:text-base md:text-lg font-bold text-foreground leading-snug">
          {/* Stretched link: the whole card opens the product; Compare sits above it */}
          <Link
            href={href}
            className="after:absolute after:inset-0 after:content-[''] after:rounded-xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring group-hover:text-hero-accent transition-colors"
          >
            {product.name}
          </Link>
        </h2>
        {product.model && <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{product.model}</p>}
        {variantCount > 1 && <p className="sm:hidden text-xs text-muted-foreground mt-1">{variantCount} models</p>}

        {specs.length > 0 && (
          <dl className="hidden sm:block mt-4 mb-2">
            {specs.map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-4 text-xs py-1.5 border-b border-border/60 last:border-0">
                <dt className="text-muted-foreground shrink-0 max-w-[45%]">{k}</dt>
                <dd className="font-medium text-foreground text-right truncate">{v}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-auto pt-2 sm:pt-3 flex items-center justify-between gap-2">
          <span className="hidden sm:inline text-sm font-semibold text-hero-accent">View details</span>
          <button
            type="button"
            onClick={onToggleCompare}
            disabled={compareDisabled}
            aria-pressed={compared}
            aria-label={`Compare ${product.name}`}
            title={compareDisabled ? `You can compare up to ${MAX_COMPARE} products` : undefined}
            className={cn(
              "relative z-10 inline-flex items-center gap-1.5 min-h-[36px] -mx-1 px-1 rounded-md text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40 disabled:cursor-not-allowed",
              compared ? "text-hero-accent" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <span className={cn("w-4 h-4 rounded-sm border flex items-center justify-center", compared ? "bg-hero-accent border-hero-accent text-white" : "border-border")}>
              {compared && <Check className="w-3 h-3 stroke-[3]" />}
            </span>
            Compare
          </button>
        </div>
      </div>
    </article>
  );
}
