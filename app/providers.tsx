"use client";

import { QuoteModalProvider } from "@/providers/QuoteModalContext";
import { QuoteBasketProvider } from "@/providers/QuoteBasketContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QuoteBasketProvider>
      <QuoteModalProvider>{children}</QuoteModalProvider>
    </QuoteBasketProvider>
  );
}
