"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import CompareTray from "@/components/products/CompareTray";
import InlineCtaBlock from "@/components/forms/InlineCtaBlock";
import { useCompare } from "@/hooks/use-compare";
import type { CatalogueItem } from "@/lib/catalogue";
import { cn } from "@/lib/utils";

const STANDARDS_PREVIEW = 8;

type Facet = { value: string; count: number };

function countBy(values: string[][]): Facet[] {
  const counts = new Map<string, number>();
  values.forEach((list) => list.forEach((v) => counts.set(v, (counts.get(v) || 0) + 1)));
  return Array.from(counts, ([value, count]) => ({ value, count })).sort(
    (a, b) => b.count - a.count || a.value.localeCompare(b.value, undefined, { numeric: true }),
  );
}

/**
 * Category listing with product-type and test-standard filters. Both filters are kept in the
 * URL (?type=, ?std=) so a filtered view can be shared or reloaded.
 */
export default function CategoryClient({
  items,
  categoryName,
  initialType,
  initialStandards,
}: {
  items: CatalogueItem[];
  categoryName: string;
  initialType?: string;
  initialStandards?: string[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const compare = useCompare();

  const types = useMemo(
    () => countBy(items.map((p) => (p.subCategory ? [p.subCategory] : []))).sort((a, b) => a.value.localeCompare(b.value)),
    [items],
  );
  const standards = useMemo(() => countBy(items.map((p) => p.standards)), [items]);

  const [activeType, setActiveType] = useState(() => (initialType && types.some((t) => t.value === initialType) ? initialType : ""));
  const [selectedStandards, setSelectedStandards] = useState<string[]>(() =>
    (initialStandards || []).filter((s) => standards.some((f) => f.value === s)),
  );
  const [showAllStandards, setShowAllStandards] = useState(false);
  const [mobileStandardsOpen, setMobileStandardsOpen] = useState(false);

  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const params = new URLSearchParams();
    if (activeType) params.set("type", activeType);
    selectedStandards.forEach((s) => params.append("std", s));
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [activeType, selectedStandards, pathname, router]);

  const results = items.filter((p) => {
    if (activeType && p.subCategory !== activeType) return false;
    if (selectedStandards.length > 0 && !selectedStandards.some((s) => p.standards.includes(s))) return false;
    return true;
  });

  const showTypes = types.length > 1;
  const hasFilters = Boolean(activeType) || selectedStandards.length > 0;
  const clearFilters = () => {
    setActiveType("");
    setSelectedStandards([]);
  };
  const toggleStandard = (s: string) => setSelectedStandards((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  const typeFacets = [{ value: "", count: items.length }, ...types];
  const visibleStandards = showAllStandards ? standards : standards.slice(0, STANDARDS_PREVIEW);

  // Keep the selected chip in view in the phone rail (e.g. after a ?type= deep link).
  const railRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const rail = railRef.current;
    const chip = rail?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (rail && chip) rail.scrollTo({ left: chip.offsetLeft - 16 });
  }, [activeType]);

  const standardCheckbox = (s: Facet) => {
    const on = selectedStandards.includes(s.value);
    return (
      <label className="flex min-h-[36px] cursor-pointer items-center gap-3 rounded-md px-2 text-[15px] hover:bg-surface has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring">
        <input type="checkbox" checked={on} onChange={() => toggleStandard(s.value)} className="h-4 w-4 accent-[hsl(var(--primary))]" />
        <span className={cn("flex-1", on ? "font-semibold text-foreground" : "text-foreground/90")}>{s.value}</span>
        <span className="text-sm tabular-nums text-muted-foreground">{s.count}</span>
      </label>
    );
  };

  return (
    <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pb-16 pt-6 md:pt-10">
      {/* Phones and tablets: sticky type rail, standards in a collapsible panel */}
      <div className="sticky top-[72px] z-30 -mx-4 mb-5 border-b border-border bg-background sm:-mx-6 lg:hidden">
        <div ref={railRef} className="scrollbar-none flex items-center gap-2 overflow-x-auto px-4 py-2.5 sm:px-6" role="toolbar" aria-label="Filter by product type">
          {showTypes &&
            typeFacets.map((f) => (
              <button
                key={f.value || "all"}
                type="button"
                onClick={() => setActiveType(f.value)}
                aria-pressed={activeType === f.value}
                className={cn(
                  "inline-flex h-10 shrink-0 items-center gap-1.5 rounded-md border px-3.5 text-sm font-medium",
                  activeType === f.value ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-foreground",
                )}
              >
                {f.value || "All"}
                <span className={cn("text-xs tabular-nums", activeType === f.value ? "text-primary-foreground/80" : "text-muted-foreground")}>{f.count}</span>
              </button>
            ))}
          {standards.length > 0 && (
            <button
              type="button"
              onClick={() => setMobileStandardsOpen((o) => !o)}
              aria-expanded={mobileStandardsOpen}
              aria-controls="mobile-standards"
              className={cn(
                "inline-flex h-10 shrink-0 items-center gap-1.5 rounded-md border px-3.5 text-sm font-medium",
                selectedStandards.length > 0 ? "border-accent text-accent" : "border-border text-foreground",
              )}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden />
              Standards{selectedStandards.length > 0 && ` (${selectedStandards.length})`}
              <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", mobileStandardsOpen && "rotate-180")} aria-hidden />
            </button>
          )}
        </div>
        <div id="mobile-standards" hidden={!mobileStandardsOpen} className="max-h-[45vh] overflow-y-auto px-2 pb-3 sm:px-4">
          <fieldset>
            <legend className="sr-only">Test standard</legend>
            <ul className="grid sm:grid-cols-2">
              {standards.map((s) => (
                <li key={s.value}>{standardCheckbox(s)}</li>
              ))}
            </ul>
          </fieldset>
        </div>
      </div>

      <div className="flex flex-col items-start gap-10 lg:flex-row">
        <aside className="sticky top-[96px] hidden max-h-[calc(100vh-7rem)] w-64 shrink-0 space-y-8 overflow-y-auto pr-1 lg:block" aria-label="Filters">
          {showTypes && (
            <fieldset>
              <legend className="mb-2 text-sm font-semibold text-foreground">Product type</legend>
              <ul className="flex flex-col">
                {typeFacets.map((f) => (
                  <li key={f.value || "all"}>
                    <label className="flex min-h-[40px] cursor-pointer items-center gap-3 rounded-md px-2 text-[15px] hover:bg-surface has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring">
                      <input
                        type="radio"
                        name="product-type"
                        checked={activeType === f.value}
                        onChange={() => setActiveType(f.value)}
                        className="h-4 w-4 accent-[hsl(var(--primary))]"
                      />
                      <span className={cn("flex-1", activeType === f.value ? "font-semibold text-foreground" : "text-foreground/90")}>{f.value || "All products"}</span>
                      <span className="text-sm tabular-nums text-muted-foreground">{f.count}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </fieldset>
          )}

          {standards.length > 0 && (
            <fieldset className={cn(showTypes && "border-t border-border pt-6")}>
              <legend className="mb-2 text-sm font-semibold text-foreground">Test standard</legend>
              <ul className="flex flex-col">
                {visibleStandards.map((s) => (
                  <li key={s.value}>{standardCheckbox(s)}</li>
                ))}
              </ul>
              {standards.length > STANDARDS_PREVIEW && (
                <button
                  type="button"
                  onClick={() => setShowAllStandards((v) => !v)}
                  aria-expanded={showAllStandards}
                  className="mt-2 rounded-sm px-2 text-sm font-semibold text-accent hover:text-accent-hover"
                >
                  {showAllStandards ? "Show fewer" : `Show all ${standards.length} standards`}
                </button>
              )}
            </fieldset>
          )}
        </aside>

        <div className="w-full min-w-0 flex-1">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[15px] text-muted-foreground" aria-live="polite">
              <span className="font-semibold tabular-nums text-foreground">{results.length}</span> {results.length === 1 ? "product" : "products"}
              {activeType && <> in {activeType}</>}
              {selectedStandards.length > 0 && <> meeting {selectedStandards.join(" or ")}</>}
            </p>
            {hasFilters && (
              <button type="button" onClick={clearFilters} className="inline-flex min-h-[40px] items-center gap-1 rounded-sm text-sm font-semibold text-accent hover:text-accent-hover">
                <X className="h-3.5 w-3.5" aria-hidden /> Clear filters
              </button>
            )}
          </div>

          {results.length === 0 ? (
            <div className="rounded-lg border border-border p-10 text-center">
              <p className="font-medium text-foreground">No products match these filters.</p>
              <p className="mt-1 text-sm text-muted-foreground">Remove a standard or choose another product type.</p>
              <button type="button" onClick={clearFilters} className="btn-outline mt-5 h-11 px-5 text-sm">
                Clear filters
              </button>
            </div>
          ) : (
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
              {results.map((item, i) => (
                <li key={item.id}>
                  <ProductCard
                    item={item}
                    headingLevel="h2"
                    priority={i < 3}
                    compare={{
                      selected: compare.has(item.id),
                      disabled: !compare.has(item.id) && compare.full,
                      onToggle: () => compare.toggle({ id: item.id, name: item.name }),
                    }}
                  />
                </li>
              ))}
            </ul>
          )}

          <div className="mt-12 md:mt-16">
            <InlineCtaBlock
              title={`Not sure which ${categoryName.toLowerCase()} model fits?`}
              description="Tell us your test standard, sample type and daily volume. We will shortlist the right configuration."
              primaryCta="Get a recommendation"
              secondaryCta="Call an engineer"
            />
          </div>
        </div>
      </div>

      <CompareTray items={compare.items} onRemove={compare.remove} onClear={compare.clear} />
    </div>
  );
}
