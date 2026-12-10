import Link from "next/link";
import ProductPhoto from "@/components/products/ProductPhoto";
import QuoteButton from "@/components/products/QuoteButton";
import type { CatalogueItem } from "@/lib/catalogue";
import { manufacturerBySlug } from "@/lib/manufacturers";

interface ProductCardProps {
  item: CatalogueItem;
  /** Show the category above the name (useful in mixed listings). */
  showCategory?: boolean;
  headingLevel?: "h2" | "h3";
  priority?: boolean;
}

/**
 * One product family: photo, name, manufacturer and a quote button. No specifications on
 * purpose: buyers pick the range here and get figures from the product page or the quotation.
 * The whole card links to the product page; the quote button sits above the stretched link.
 */
export default function ProductCard({ item, showCategory, headingLevel = "h3", priority }: ProductCardProps) {
  const Heading = headingLevel;
  const eyebrow = showCategory ? item.categoryName : item.subCategory;
  const maker = (item.manufacturerSlug && manufacturerBySlug(item.manufacturerSlug)?.name) || item.brand;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-md border border-border bg-card transition-[border-color,box-shadow] duration-150 hover:border-primary/35 hover:shadow-card-hover">
      <ProductPhoto
        src={item.image}
        alt=""
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 300px"
        className="aspect-[4/3] border-b border-border"
        inset="sm"
        priority={priority}
      />

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        {eyebrow && <p className="truncate text-xs font-semibold uppercase tracking-[0.06em] text-accent">{eyebrow}</p>}
        <Heading className="mt-1.5 text-[15px] font-semibold leading-snug text-foreground sm:text-base [text-wrap:pretty]">
          <Link
            href={item.href}
            className="rounded-sm after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-md focus-visible:after:ring-2 focus-visible:after:ring-ring group-hover:text-primary"
          >
            {item.name}
          </Link>
        </Heading>
        <p className="mt-1 line-clamp-1 text-[13px] text-muted-foreground sm:text-sm">
          {maker ? `By ${maker}` : ""}
        </p>

        <div className="relative z-10 mt-auto pt-3">
          <QuoteButton
            productId={item.id}
            productName={item.name}
            category={item.categoryName}
            className="inline-flex h-10 w-full items-center justify-center rounded-md border border-primary/25 px-3 text-sm font-semibold text-primary hover:border-primary/60 hover:bg-surface"
          >
            Get a quote<span className="sr-only"> for {item.name}</span>
          </QuoteButton>
        </div>
      </div>
    </article>
  );
}
