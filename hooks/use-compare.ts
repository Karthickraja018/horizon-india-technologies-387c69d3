"use client";

import { useCallback, useEffect, useState } from "react";

export const MAX_COMPARE = 3;
const KEY = "hit.compare";

export interface CompareEntry {
  id: string;
  name: string;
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
        setItems(stored.filter((x) => x && typeof x.id === "string" && typeof x.name === "string").slice(0, MAX_COMPARE));
      }
    } catch {
      /* storage unavailable or malformed */
    }
  }, []);

  const toggle = useCallback((entry: CompareEntry) => {
    setItems((prev) => {
      const next = prev.some((x) => x.id === entry.id)
        ? prev.filter((x) => x.id !== entry.id)
        : prev.length < MAX_COMPARE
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

  return {
    items,
    toggle,
    remove,
    clear,
    has: (id: string) => items.some((x) => x.id === id),
    full: items.length >= MAX_COMPARE,
  };
}
