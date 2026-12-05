"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import CatalogueSearch from "@/components/products/CatalogueSearch";
import { categoryIcon } from "@/lib/categoryIcons";
import { cn } from "@/lib/utils";
import type { CatalogueItem } from "@/lib/catalogue";
import type { Category } from "@/types";

interface ExploreEquipmentProps {
  categories: Category[];
  curated: CatalogueItem[];
  byCategory: Record<string, CatalogueItem[]>;
  /** "featured" or a category slug. */
  filter: string;
  onFilterChange: (slug: string) => void;
}

/** A short, curated look at the range. Search and full listings live in the catalogue. */
export default function ExploreEquipment({ categories, curated, byCategory, filter, onFilterChange }: ExploreEquipmentProps) {
  const active = categories.find((c) => c.slug === filter);
  const items = active ? byCategory[active.slug] || [] : curated;

  return (
    <section id="explore" aria-labelledby="explore-title" className="scroll-mt-[72px] bg-background py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
          <div className="max-w-xl">
            <h2 id="explore-title" className="font-heading text-2xl font-bold tracking-tight text-primary md:text-[2rem]">
              Featured equipment
            </h2>
            <p className="mt-2 text-[15px] text-muted-foreground md:text-base">
              One instrument from each range. Choose a category, or search the full catalogue.
            </p>
          </div>
          <CatalogueSearch id="home-search" placeholder="Search, e.g. Brinell or TKB-3000" className="w-full md:w-[26rem] shrink-0" />
        </div>

        <div role="group" aria-label="Show equipment from" className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
          <CategoryCard
            icon={<Star className="h-[18px] w-[18px]" aria-hidden />}
            name="Featured"
            detail={`${curated.length} instruments`}
            selected={filter === "featured"}
            onSelect={() => onFilterChange("featured")}
          />
          {categories.map((c) => {
            const Icon = categoryIcon(c.slug);
            return (
              <CategoryCard
                key={c.slug}
                icon={<Icon className="h-[18px] w-[18px]" aria-hidden />}
                name={c.name}
                detail={`${c.modelCount} ${c.modelCount === 1 ? "model" : "models"}`}
                selected={filter === c.slug}
                onSelect={() => onFilterChange(c.slug)}
              />
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-border pb-4">
          <p className="text-[15px] text-muted-foreground" aria-live="polite">
            {active ? (
              <>
                Showing <span className="font-semibold text-foreground">{items.length}</span> of {active.instrumentCount} {active.name.toLowerCase()} products
              </>
            ) : (
              <>A selection across {categories.length} categories</>
            )}
          </p>
          <Link
            href={active ? `/products/${active.slug}` : "/products"}
            className="group inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-accent hover:text-accent-hover"
          >
            {active ? `All ${active.name.toLowerCase()}` : "Full catalogue"}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>

        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 md:gap-5">
          {items.map((p) => (
            <li key={p.id}>
              <ProductCard item={p} showCategory={!active} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CategoryCard({
  icon,
  name,
  detail,
  selected,
  onSelect,
}: {
  icon: ReactNode;
  name: string;
  detail: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        "flex min-h-[60px] items-center gap-2.5 rounded-md border p-2.5 text-left transition-colors sm:gap-3 sm:p-3",
        selected ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-foreground hover:border-primary/30 hover:bg-surface",
      )}
    >
      <span
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-md sm:h-10 sm:w-10",
          selected ? "bg-primary-foreground/10 text-primary-foreground" : "bg-surface text-accent",
        )}
      >
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold leading-snug sm:text-[15px]">{name}</span>
        <span className={cn("block text-xs tabular-nums sm:text-sm", selected ? "text-primary-foreground/80" : "text-muted-foreground")}>{detail}</span>
      </span>
    </button>
  );
}
