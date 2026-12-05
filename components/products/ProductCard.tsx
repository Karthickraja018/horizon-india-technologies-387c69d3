import Link from "next/link";
import { Check } from "lucide-react";
import ProductPhoto from "@/components/products/ProductPhoto";
import { cn } from "@/lib/utils";
import type { CatalogueItem } from "@/lib/catalogue";

interface ProductCardProps {
  item: CatalogueItem;
  /** Show the category above the name (useful in mixed listings). */
  showCategory?: boolean;
  headingLevel?: "h2" | "h3";
  compare?: {
    selected: boolean;
    disabled: boolean;
    onToggle: () => void;
  };
  priority?: boolean;
}

/**
 * One product family. The whole card links to the product page; the compare checkbox sits
 * above the stretched link so it stays independently clickable and focusable.
 */
export default function ProductCard({ item, showCategory, headingLevel = "h3", compare, priority }: ProductCardProps) {
  const Heading = headingLevel;
  const modelCount = item.models.length;
  const eyebrow = showCategory ? item.categoryName : item.subCategory;
  const compareId = `compare-${item.id}`;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-lg border bg-card transition-[border-color,box-shadow] duration-150",
        compare?.selected ? "border-accent ring-1 ring-accent" : "border-border hover:border-primary/30 hover:shadow-card-hover",
      )}
    >
      <ProductPhoto
        src={item.image}
        alt=""
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 300px"
        className="aspect-[4/3] border-b border-border"
        inset="sm"
        priority={priority}
      />

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        {eyebrow && <p className="truncate text-xs font-medium text-accent">{eyebrow}</p>}
        <Heading className="mt-1 text-[15px] sm:text-base font-semibold leading-snug text-foreground">
          <Link
            href={item.href}
            className="rounded-sm after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-lg focus-visible:after:ring-2 focus-visible:after:ring-ring group-hover:text-primary"
          >
            {item.name}
          </Link>
        </Heading>
        <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
          {modelCount > 1 ? `${modelCount} models · ${item.models.slice(0, 2).join(", ")}${modelCount > 2 ? "…" : ""}` : item.models[0] || item.brand}
        </p>

        {item.keySpecs.length > 0 && (
          <dl className="mt-3 hidden border-t border-border sm:block">
            {item.keySpecs.map((s) => (
              <div key={s.id} className="flex items-baseline justify-between gap-3 border-b border-border/70 py-1.5 text-[13px] last:border-0">
                <dt className="shrink-0 text-muted-foreground">{s.label}</dt>
                <dd className="truncate text-right font-medium text-foreground" title={s.value}>
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {compare && (
          <div className="relative z-10 mt-auto pt-3">
            <input
              id={compareId}
              type="checkbox"
              checked={compare.selected}
              disabled={compare.disabled}
              onChange={compare.onToggle}
              className="peer sr-only"
            />
            <label
              htmlFor={compareId}
              title={compare.disabled ? "You can compare up to 3 products" : undefined}
              className={cn(
                "inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-md text-sm font-medium peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
                compare.selected ? "text-accent" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span
                className={cn(
                  "flex h-[18px] w-[18px] items-center justify-center rounded-sm border",
                  compare.selected ? "border-accent bg-accent text-white" : "border-input bg-background",
                )}
                aria-hidden
              >
                {compare.selected && <Check className="h-3 w-3 stroke-[3]" />}
              </span>
              Compare<span className="sr-only"> {item.name}</span>
            </label>
          </div>
        )}
      </div>
    </article>
  );
}
