"use client";

import { useCallback, useState } from "react";
import HeroSection from "@/components/home/HeroSection";
import ExploreEquipment from "@/components/home/ExploreEquipment";
import type { CatalogueItem, CatalogueStats } from "@/lib/catalogue";
import type { Category } from "@/types";

/**
 * Hero showcase + "Featured equipment" share one selection: picking a category card shows it in
 * the showcase, and stepping the showcase moves a category filter along with it
 * (the "Featured" filter is left alone).
 */
export default function HomeDiscovery({
  categories,
  curated,
  byCategory,
  stats,
}: {
  /** In showcase order. */
  categories: Category[];
  /** Cross-category selection shown by default. */
  curated: CatalogueItem[];
  /** Top instruments per category slug. */
  byCategory: Record<string, CatalogueItem[]>;
  stats: CatalogueStats;
}) {
  const [showcaseIndex, setShowcaseIndex] = useState(0);
  const [filter, setFilter] = useState("featured");

  const showCategoryAt = useCallback(
    (i: number) => {
      setShowcaseIndex(i);
      setFilter((f) => (f === "featured" ? f : categories[i]?.slug ?? f));
    },
    [categories],
  );

  const selectFilter = useCallback(
    (slug: string) => {
      setFilter(slug);
      const i = categories.findIndex((c) => c.slug === slug);
      if (i >= 0) setShowcaseIndex(i);
    },
    [categories],
  );

  return (
    <>
      <HeroSection categories={categories} index={showcaseIndex} onIndexChange={showCategoryAt} stats={stats} />
      <ExploreEquipment categories={categories} curated={curated} byCategory={byCategory} filter={filter} onFilterChange={selectFilter} />
    </>
  );
}
