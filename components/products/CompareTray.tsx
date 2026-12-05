"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { MAX_COMPARE } from "@/hooks/use-compare";

/** Fixed bar listing the products picked for comparison. Sits above the phone action bar. */
export default function CompareTray({
  items,
  onRemove,
  onClear,
}: {
  items: { id: string; name: string; categoryName: string }[];
  onRemove: (id: string) => void;
  onClear: () => void;
}) {
  if (items.length === 0) return null;
  const ready = items.length >= 2;

  return (
    <section
      aria-label="Products selected for comparison"
      className="fixed inset-x-0 bottom-[72px] z-40 px-3 md:bottom-0 md:p-4"
    >
      <div className="mx-auto flex max-w-[1320px] flex-col gap-3 rounded-lg border border-border bg-background p-3 shadow-[0_-4px_24px_-8px_rgba(12,25,43,0.25)] md:flex-row md:items-center md:justify-between md:p-4">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <p className="mr-1 text-sm font-semibold text-foreground" aria-live="polite">
            Compare {items.length}/{MAX_COMPARE}
            <span className="font-normal text-muted-foreground"> · {items[0].categoryName}</span>
          </p>
          <ul className="flex min-w-0 flex-wrap gap-2">
            {items.map((i) => (
              <li key={i.id} className="flex h-8 max-w-[14rem] items-center gap-1 rounded-md border border-border bg-surface pl-2.5 text-sm text-foreground">
                <span className="truncate">{i.name}</span>
                <button
                  type="button"
                  onClick={() => onRemove(i.id)}
                  aria-label={`Remove ${i.name} from comparison`}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" onClick={onClear} className="h-10 rounded-md px-3 text-sm font-medium text-muted-foreground hover:text-foreground">
            Clear
          </button>
          {ready ? (
            <Link
              href={`/products/compare?ids=${items.map((i) => i.id).join(",")}`}
              className="inline-flex h-10 flex-1 items-center justify-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 md:flex-none"
            >
              Compare {items.length} products
            </Link>
          ) : (
            <p className="text-sm text-muted-foreground">Select one more to compare</p>
          )}
        </div>
      </div>
    </section>
  );
}
