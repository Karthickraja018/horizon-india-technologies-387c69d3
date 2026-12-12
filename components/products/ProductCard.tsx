import Link from "next/link";
import ProductPhoto from "@/components/products/ProductPhoto";
import QuoteButton from "@/components/products/QuoteButton";
import type { CatalogueItem } from "@/lib/catalogue";

interface ProductCardProps {
  item: CatalogueItem;
  /** Show the category above the name (useful in mixed listings). */
  showCategory?: boolean;
  headingLevel?: "h2" | "h3";
  /** List the range's variants under its name. */
  showTypes?: boolean;
  priority?: boolean;
}

/**
 * One product range: photo, name, optionally its variants, and a quote button. No specifications
 * on purpose: they are on the range page. The whole card links to that page; the variant links and
 * quote button sit above the stretched link.
 */
export default function ProductCard({ item, showCategory, headingLevel = "h3", showTypes, priority }: ProductCardProps) {
  const Heading = headingLevel;
  const count = item.types.length > 1 ? `${item.types.length} types` : "";
  const eyebrow = showCategory ? item.categoryName : count;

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

        {showTypes && item.types.length > 1 && (
          <ul className="relative z-10 mt-3 divide-y divide-border border-t border-border" aria-label={`${item.name}: available types`}>
            {item.types.map((t) => (
              <li key={t.href}>
                <Link href={t.href} className="block py-2 text-sm leading-snug text-muted-foreground hover:text-accent hover:underline underline-offset-2">
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        )}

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
