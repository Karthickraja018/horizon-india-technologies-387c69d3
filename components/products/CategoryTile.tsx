import ProductPhoto from "@/components/products/ProductPhoto";
import Link from "next/link";
import type { Category } from "@/types";

/** Compact category card: photo, name, product count. Used on the home page grid. */
export default function CategoryTile({ category }: { category: Category }) {
  return (
    <Link
      href={`/products/${category.slug}`}
      className="group flex flex-col h-full bg-card border border-border rounded-xl overflow-hidden transition-[border-color,box-shadow] duration-200 hover:border-hero-accent/50 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <ProductPhoto
        src={category.image}
        alt=""
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        className="border-b border-border"
        interactive
      />
      <div className="flex flex-col flex-1 p-3.5 sm:p-5">
        <h3 className="text-sm sm:text-lg font-bold text-foreground leading-snug group-hover:text-hero-accent transition-colors">
          {category.name}
        </h3>
        <p className="hidden sm:block text-sm text-muted-foreground line-clamp-2 mt-2">{category.description}</p>
        <p className="mt-auto pt-2 sm:pt-4 text-xs sm:text-sm font-medium text-muted-foreground">
          {category.productCount} {category.productCount === 1 ? "product" : "products"}
        </p>
      </div>
    </Link>
  );
}
