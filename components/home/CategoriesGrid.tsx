import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CategoryTile from "@/components/products/CategoryTile";
import { categories as fallbackCategories } from "@/constants/data";
import type { Category } from "@/types";

interface CategoriesGridProps {
  categories?: Category[];
}

/** Every category at a glance: no carousel, nothing hidden off-screen. */
const CategoriesGrid = ({ categories = fallbackCategories }: CategoriesGridProps) => {
  const totalProducts = categories.reduce((sum, c) => sum + c.productCount, 0);

  return (
    <section className="bg-background py-14 md:py-20 lg:py-24 border-y border-border" aria-labelledby="categories-heading">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-12">
          <div className="max-w-2xl">
            <h2 id="categories-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3">
              Product categories
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              {totalProducts} instruments for hardness, material, impact and optical testing.
            </p>
          </div>
          <Link
            href="/products"
            className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-hero-accent hover:text-hero-accent-hover rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Browse the full catalogue <ArrowRight className="w-4 h-4" aria-hidden />
          </Link>
        </div>

        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {categories.map((cat) => (
            <li key={cat.slug}>
              <CategoryTile category={cat} />
            </li>
          ))}
          <li>
            <Link
              href="/products"
              className="group flex flex-col items-start justify-end h-full min-h-[160px] p-4 sm:p-6 rounded-xl bg-primary text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <span className="text-sm sm:text-lg font-bold leading-snug">Full catalogue</span>
              <span className="text-xs sm:text-sm text-primary-foreground/70 mt-1">
                {totalProducts} products in {categories.length} categories
              </span>
              <ArrowRight className="w-5 h-5 mt-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default CategoriesGrid;
