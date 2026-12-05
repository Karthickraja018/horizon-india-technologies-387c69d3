"use client";

import { useCallback, useEffect, useState } from "react";

export const MAX_COMPARE = 3;
const KEY = "hit.compare.v2";

export interface CompareEntry {
  id: string;
  name: string;
  /** Category slug. Only equipment of one category is compared, so rows mean the same thing. */
  category: string;
  categoryName: string;
}

/** What a card needs to render its compare control. */
export interface CompareControl {
  selected: boolean;
  disabled: boolean;
  /** Why the control is disabled, shown to the visitor. */
  reason?: string;
  onToggle: () => void;
}

function write(next: CompareEntry[]) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable */
  }
}

/** Products picked for comparison, kept for the browser session so they survive navigation between categories. */
export function useCompare() {
  const [items, setItems] = useState<CompareEntry[]>([]);

  useEffect(() => {
    try {
      const stored = JSON.parse(sessionStorage.getItem(KEY) || "[]");
      if (Array.isArray(stored)) {
        const valid = stored.filter(
          (x) => x && typeof x.id === "string" && typeof x.name === "string" && typeof x.category === "string",
        ) as CompareEntry[];
        // Keep only entries of the first entry's category (older sessions could mix them).
        setItems(valid.filter((x) => x.category === valid[0]?.category).slice(0, MAX_COMPARE));
      }
    } catch {
      /* storage unavailable or malformed */
    }
  }, []);

  const toggle = useCallback((entry: CompareEntry) => {
    setItems((prev) => {
      const next = prev.some((x) => x.id === entry.id)
        ? prev.filter((x) => x.id !== entry.id)
        : prev.length < MAX_COMPARE && (prev.length === 0 || prev[0].category === entry.category)
          ? [...prev, entry]
          : prev;
      write(next);
      return next;
    });
  }, []);

  const remove = useCallback((id: string) => {
    setItems((prev) => {
      const next = prev.filter((x) => x.id !== id);
      write(next);
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    setItems([]);
    write([]);
  }, []);

  const has = (id: string) => items.some((x) => x.id === id);

  /** Compare control for a catalogue card, or undefined for listings that cannot be compared. */
  const controlFor = (item: { id: string; name: string; categorySlug: string; categoryName: string; isAccessory: boolean }): CompareControl | undefined => {
    if (item.isAccessory) return undefined;
    const selected = has(item.id);
    let reason: string | undefined;
    if (!selected && items.length > 0 && items[0].category !== item.categorySlug) {
      reason = `Compare within ${items[0].categoryName} only`;
    } else if (!selected && items.length >= MAX_COMPARE) {
      reason = `Up to ${MAX_COMPARE} products`;
    }
    return {
      selected,
      disabled: Boolean(reason),
      reason,
      onToggle: () => toggle({ id: item.id, name: item.name, category: item.categorySlug, categoryName: item.categoryName }),
    };
  };

  return {
    items,
    toggle,
    remove,
    clear,
    has,
    controlFor,
    full: items.length >= MAX_COMPARE,
  };
}
