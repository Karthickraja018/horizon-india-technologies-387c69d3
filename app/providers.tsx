"use client";

import { QuoteModalProvider } from "@/providers/QuoteModalContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return <QuoteModalProvider>{children}</QuoteModalProvider>;
}
