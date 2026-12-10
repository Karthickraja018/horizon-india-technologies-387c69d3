"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { X } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import InlineCtaBlock from "@/components/forms/InlineCtaBlock";
import { manufacturerBySlug } from "@/lib/manufacturers";
import type { CatalogueItem } from "@/lib/catalogue";
import { cn } from "@/lib/utils";

type Facet = { value: string; label: string; count: number };

function facets(values: (string | undefined)[], label: (v: string) => string = (v) => v): Facet[] {
  const counts = new Map<string, number>();
  values.forEach((v) => v && counts.set(v, (counts.get(v) || 0) + 1));
  return Array.from(counts, ([value, count]) => ({ value, label: label(value), count })).sort((a, b) => a.label.localeCompare(b.label));
}

/** A row of single-choice chips with an "All" option. */
function ChipRow({ label, options, total, value, onChange }: { label: string; options: Facet[]; total: number; value: string; onChange: (v: string) => void }) {
  if (options.length < 2) return null;
  const all: Facet = { value: "", label: "All", count: total };
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-x-2 gap-y-2">
      <span className="mr-1 w-full text-sm font-semibold text-foreground sm:w-auto">{label}</span>
      {[all, ...options].map((f) => {
        const on = value === f.value;
        return (
          <button
            key={f.value || "all"}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(f.value)}
            className={cn(
              "inline-flex h-10 items-center gap-1.5 rounded-md border px-3.5 text-sm font-medium",
              on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-foreground hover:border-primary/40",
            )}
          >
            {f.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Category listing, filtered by product type and manufacturer. Both choices live in the URL
 * (?type=, ?brand=) so a filtered view can be shared or reloaded.
 */
export default function CategoryClient({
  items,
  categoryName,
  initialType,
  initialBrand,
}: {
  items: CatalogueItem[];
  categoryName: string;
  initialType?: string;
  initialBrand?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const types = useMemo(() => facets(items.map((p) => p.subCategory)), [items]);
  const brands = useMemo(() => facets(items.map((p) => p.manufacturerSlug), (s) => manufacturerBySlug(s)?.name || s), [items]);

  const [type, setType] = useState(() => (initialType && types.some((t) => t.value === initialType) ? initialType : ""));
  const [brand, setBrand] = useState(() => (initialBrand && brands.some((b) => b.value === initialBrand) ? initialBrand : ""));

  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const params = new URLSearchParams();
    if (type) params.set("type", type);
    if (brand) params.set("brand", brand);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [type, brand, pathname, router]);

  const results = items.filter((p) => (!type || p.subCategory === type) && (!brand || p.manufacturerSlug === brand));
  const hasFilters = Boolean(type || brand);
  const clear = () => {
    setType("");
    setBrand("");
  };

  return (
    <div className="mx-auto max-w-[1320px] px-4 pb-16 pt-6 sm:px-6 md:pt-10 lg:px-8">
      {(types.length > 1 || brands.length > 1) && (
        <div className="mb-6 flex flex-col gap-4 rounded-lg border border-border bg-surface p-4 sm:p-5">
          <ChipRow label="Type" options={types} total={items.length} value={type} onChange={setType} />
          <ChipRow label="Manufacturer" options={brands} total={items.length} value={brand} onChange={setBrand} />
        </div>
      )}

      {hasFilters && (
        <div className="mb-5 flex items-center justify-between gap-3">
          <p className="sr-only" aria-live="polite">
            {results.length} {results.length === 1 ? "product" : "products"} shown
          </p>
          <button type="button" onClick={clear} className="inline-flex min-h-[40px] items-center gap-1 rounded-sm text-sm font-semibold text-accent hover:text-accent-hover">
            <X className="h-3.5 w-3.5" aria-hidden /> Clear filters
          </button>
        </div>
      )}

      {results.length === 0 ? (
        <div className="rounded-lg border border-border p-10 text-center">
          <p className="font-medium text-foreground">No products match these filters.</p>
          <button type="button" onClick={clear} className="btn-outline mt-5 h-11 px-5 text-sm">
            Clear filters
          </button>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
          {results.map((item, i) => (
            <li key={item.id}>
              <ProductCard item={item} headingLevel="h2" priority={i < 4} />
            </li>
          ))}
        </ul>
      )}

      <div className="mt-12 md:mt-16">
        <InlineCtaBlock
          title={`Not sure which ${categoryName.toLowerCase()} fits?`}
          description="Tell us what you need to test and how many samples a day. We will suggest the right machine and send a quotation."
          primaryCta="Get a recommendation"
          secondaryCta="Call us"
        />
      </div>
    </div>
  );
}
