"use client";

import { useCallback, useMemo, useState } from "react";
import HeroSection from "@/components/home/HeroSection";
import ExploreEquipment from "@/components/home/ExploreEquipment";
import type { Category } from "@/types";

/** The slice of a product the home page needs: enough to list, search and link it. */
export interface CatalogueItem {
  id: string;
  name: string;
  slug: string;
  categorySlug: string;
  categoryName: string;
  subCategory?: string;
  image?: string;
  /** Model names of the product's variants (or its single model), used for search and the card. */
  models: string[];
}

interface HomeDiscoveryProps {
  categories: Category[];
  products: CatalogueItem[];
}

/**
 * Hero showcase + "Explore our equipment" share one selection:
 * picking a category card shows it in the showcase, and stepping the showcase
 * moves a category filter along with it (an "All products" filter is left alone).
 */
export default function HomeDiscovery({ categories, products }: HomeDiscoveryProps) {
  // Biggest category first: it is the most common enquiry.
  const ordered = useMemo(
    () => [...categories].sort((a, b) => (b.productCount || 0) - (a.productCount || 0)),
    [categories],
  );
  const [showcaseIndex, setShowcaseIndex] = useState(0);
  const [filter, setFilter] = useState<string>("all");

  const showCategoryAt = useCallback(
    (i: number) => {
      setShowcaseIndex(i);
      setFilter((f) => (f === "all" ? f : ordered[i]?.slug ?? f));
    },
    [ordered],
  );

  const selectFilter = useCallback(
    (slug: string) => {
      setFilter(slug);
      const i = ordered.findIndex((c) => c.slug === slug);
      if (i >= 0) setShowcaseIndex(i);
    },
    [ordered],
  );

  const modelCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of products) counts[p.categorySlug] = (counts[p.categorySlug] || 0) + Math.max(p.models.length, 1);
    return counts;
  }, [products]);

  const totalInstruments = products.length || ordered.reduce((n, c) => n + (c.productCount || 0), 0);

  return (
    <>
      <HeroSection
        categories={ordered}
        index={showcaseIndex}
        onIndexChange={showCategoryAt}
        totalInstruments={totalInstruments}
        modelCounts={modelCounts}
      />
      <ExploreEquipment categories={ordered} products={products} filter={filter} onFilterChange={selectFilter} />
    </>
  );
}
