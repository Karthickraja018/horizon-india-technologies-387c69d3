"use client";

import Link from "next/link";
import { Check, ListPlus } from "lucide-react";
import { useQuoteBasket, type NewQuoteLine } from "@/providers/QuoteBasketContext";
import { trackEvent } from "@/lib/gtag";
import { cn } from "@/lib/utils";

/**
 * Adds a product (with its selected model) to the quote list. Once added, it becomes a link to
 * the list, and a polite live region announces the change.
 */
export default function AddToQuoteButton({ item, compact, className }: { item: NewQuoteLine; compact?: boolean; className?: string }) {
  const { add, has, lines, ready } = useQuoteBasket();
  const added = ready && has(item.productId, item.variantId);
  const base = cn(
    "inline-flex items-center justify-center gap-2 rounded-md border font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
    compact ? "h-10 px-3 text-sm" : "h-12 px-5 text-[15px]",
    className,
  );

  return (
    <>
      {added ? (
        <Link href="/quote" className={cn(base, "border-accent/50 bg-accent/[0.06] text-accent hover:bg-accent/10")}>
          <Check className="h-4 w-4" aria-hidden />
          In quote list ({lines.length})
        </Link>
      ) : (
        <button
          type="button"
          onClick={() => {
            add(item);
            trackEvent("quote_list_add", { product: item.productName, model: item.model });
          }}
          className={cn(base, "border-border bg-background text-foreground hover:border-foreground/30")}
        >
          <ListPlus className="h-4 w-4" aria-hidden />
          Add to quote list
        </button>
      )}
      <span className="sr-only" aria-live="polite">
        {added ? `${item.productName}${item.model ? `, model ${item.model},` : ""} is in your quote list.` : ""}
      </span>
    </>
  );
}
