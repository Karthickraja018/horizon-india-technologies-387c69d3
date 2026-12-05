import Link from "next/link";
import { Check } from "lucide-react";
import ProductPhoto from "@/components/products/ProductPhoto";
import { cn } from "@/lib/utils";
import { plural } from "@/lib/counts";
import type { CatalogueItem } from "@/lib/catalogue";
import type { CompareControl } from "@/hooks/use-compare";

interface ProductCardProps {
  item: CatalogueItem;
  /** Show the category above the name (useful in mixed listings). */
  showCategory?: boolean;
  headingLevel?: "h2" | "h3";
  /** Omitted for listings that cannot be compared (accessory ranges) or where comparing is not offered. */
  compare?: CompareControl;
  priority?: boolean;
}

/** "5 models · F-5, F-10…", "Model TKB-3000", "9 items". */
function modelLine(item: CatalogueItem): string {
  const n = item.models.length;
  if (item.isAccessory) return n > 0 ? plural(n, "item") : "Accessory range";
  if (n > 1) return `${plural(n, "model")} · ${item.models.slice(0, 2).join(", ")}${n > 2 ? "…" : ""}`;
  if (n === 1) return `Model ${item.models[0]}`;
  return item.brand || "";
}

/**
 * One product family. The whole card links to the product page; the compare checkbox sits
 * above the stretched link so it stays independently clickable and focusable.
 *
 * Specs on a multi-model family are family-level: values every model shares, or the range
 * across models. They are captioned so they are not read as one model's figures.
 */
export default function ProductCard({ item, showCategory, headingLevel = "h3", compare, priority }: ProductCardProps) {
  const Heading = headingLevel;
  const eyebrow = showCategory ? item.categoryName : item.subCategory;
  const compareId = `compare-${item.id}`;
  const reasonId = `${compareId}-reason`;
  const multiModel = !item.isAccessory && item.models.length > 1;
  const specsId = `specs-${item.id}`;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-md border bg-card transition-[border-color,box-shadow] duration-150",
        compare?.selected ? "border-accent ring-1 ring-accent" : "border-border hover:border-primary/35 hover:shadow-card-hover",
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
        {eyebrow && <p className="truncate text-xs font-semibold uppercase tracking-[0.06em] text-accent">{eyebrow}</p>}
        <Heading className="mt-1.5 text-[15px] font-semibold leading-snug text-foreground sm:text-base [text-wrap:pretty]">
          <Link
            href={item.href}
            aria-describedby={item.keySpecs.length > 0 ? specsId : undefined}
            className="rounded-sm after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-md focus-visible:after:ring-2 focus-visible:after:ring-ring group-hover:text-primary"
          >
            {item.name}
          </Link>
        </Heading>
        <p className="mt-1 line-clamp-1 text-[13px] text-muted-foreground sm:text-sm">{modelLine(item)}</p>

        {item.keySpecs.length > 0 && (
          <div id={specsId} className="mt-3 hidden border-t border-border pt-2 sm:block">
            {multiModel && (
              <p className="pb-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted-foreground">
                Across {item.models.length} models
              </p>
            )}
            <dl>
              {item.keySpecs.map((s) => (
                <div key={s.id} className="flex items-baseline justify-between gap-3 py-1 text-[13px]">
                  <dt className="shrink-0 text-muted-foreground">{s.label}</dt>
                  <dd className="truncate text-right font-semibold tabular-nums text-foreground" title={s.value}>
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {compare && (
          <div className="relative z-10 mt-auto pt-3">
            <input
              id={compareId}
              type="checkbox"
              checked={compare.selected}
              disabled={compare.disabled}
              onChange={compare.onToggle}
              aria-describedby={compare.reason ? reasonId : undefined}
              className="peer sr-only"
            />
            <label
              htmlFor={compareId}
              className={cn(
                "inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-md text-sm font-medium peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-disabled:cursor-not-allowed peer-disabled:opacity-60",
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
            {compare.reason && (
              <p id={reasonId} className="text-xs text-muted-foreground">
                {compare.reason}
              </p>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
