"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { MAX_QUOTE_ITEMS } from "@/lib/enquiry";

/**
 * The quote list: several products, each with a model, quantity and optional accessories,
 * sent together as one quotation request through the normal enquiry pipeline. Kept in
 * localStorage so it survives navigation and reloads. Nothing leaves the browser until sent.
 */
export interface QuoteLine {
  /** productId + variantId; adding the same model again raises its quantity. */
  key: string;
  productId: string;
  productName: string;
  href: string;
  variantId?: string;
  model?: string;
  quantity: number;
  /** Optional accessories offered for this product (names), for the visitor to tick. */
  accessoryOptions: string[];
  accessories: string[];
}

export type NewQuoteLine = Omit<QuoteLine, "key" | "quantity" | "accessories" | "accessoryOptions"> & {
  quantity?: number;
  accessoryOptions?: string[];
};

interface QuoteBasketValue {
  lines: QuoteLine[];
  /** Total units across lines. */
  count: number;
  ready: boolean;
  add: (line: NewQuoteLine) => void;
  update: (key: string, patch: Partial<Pick<QuoteLine, "quantity" | "accessories">>) => void;
  remove: (key: string) => void;
  clear: () => void;
  has: (productId: string, variantId?: string) => boolean;
}

const KEY = "hit.quote.v1";
const MAX_QTY = 999;
const Ctx = createContext<QuoteBasketValue | undefined>(undefined);

const lineKey = (productId: string, variantId?: string) => `${productId}:${variantId || "-"}`;
const clampQty = (n: number) => Math.min(Math.max(Math.round(n) || 1, 1), MAX_QTY);

function isLine(x: any): x is QuoteLine {
  return x && typeof x.key === "string" && typeof x.productId === "string" && typeof x.productName === "string" && typeof x.href === "string";
}

export function QuoteBasketProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<QuoteLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (Array.isArray(stored)) {
        setLines(
          stored.filter(isLine).slice(0, MAX_QUOTE_ITEMS).map((l) => ({
            ...l,
            quantity: clampQty(l.quantity),
            accessoryOptions: Array.isArray(l.accessoryOptions) ? l.accessoryOptions : [],
            accessories: Array.isArray(l.accessories) ? l.accessories : [],
          })),
        );
      }
    } catch {
      /* storage unavailable or malformed */
    }
    setReady(true);

    // Keep several tabs in step.
    const onStorage = (e: StorageEvent) => {
      if (e.key !== KEY) return;
      try {
        const next = JSON.parse(e.newValue || "[]");
        if (Array.isArray(next)) setLines(next.filter(isLine));
      } catch {
        /* ignore */
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const commit = useCallback((fn: (prev: QuoteLine[]) => QuoteLine[]) => {
    setLines((prev) => {
      const next = fn(prev);
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* storage full or unavailable: the list still works for this visit */
      }
      return next;
    });
  }, []);

  const add = useCallback(
    (line: NewQuoteLine) =>
      commit((prev) => {
        const key = lineKey(line.productId, line.variantId);
        const existing = prev.find((l) => l.key === key);
        if (existing) {
          return prev.map((l) => (l.key === key ? { ...l, quantity: clampQty(l.quantity + (line.quantity ?? 1)) } : l));
        }
        if (prev.length >= MAX_QUOTE_ITEMS) return prev;
        return [
          ...prev,
          {
            ...line,
            key,
            quantity: clampQty(line.quantity ?? 1),
            accessoryOptions: line.accessoryOptions ?? [],
            accessories: [],
          },
        ];
      }),
    [commit],
  );

  const update = useCallback(
    (key: string, patch: Partial<Pick<QuoteLine, "quantity" | "accessories">>) =>
      commit((prev) =>
        prev.map((l) =>
          l.key === key
            ? { ...l, ...patch, quantity: patch.quantity !== undefined ? clampQty(patch.quantity) : l.quantity }
            : l,
        ),
      ),
    [commit],
  );

  const remove = useCallback((key: string) => commit((prev) => prev.filter((l) => l.key !== key)), [commit]);
  const clear = useCallback(() => commit(() => []), [commit]);

  const value = useMemo<QuoteBasketValue>(
    () => ({
      lines,
      count: lines.reduce((n, l) => n + l.quantity, 0),
      ready,
      add,
      update,
      remove,
      clear,
      has: (productId, variantId) => lines.some((l) => l.key === lineKey(productId, variantId)),
    }),
    [lines, ready, add, update, remove, clear],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useQuoteBasket() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useQuoteBasket must be used within QuoteBasketProvider");
  return ctx;
}
