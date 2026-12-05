"use client";

import type { ReactNode } from "react";
import { useQuoteModal } from "@/providers/QuoteModalContext";

/** Opens the enquiry modal as a consultation (no product), for use inside server components. */
export default function ConsultButton({
  className,
  children,
  type = "consultation",
}: {
  className?: string;
  children: ReactNode;
  type?: "quote" | "consultation";
}) {
  const { openQuoteModal } = useQuoteModal();
  return (
    <button type="button" onClick={() => openQuoteModal({ type })} className={className}>
      {children}
    </button>
  );
}
