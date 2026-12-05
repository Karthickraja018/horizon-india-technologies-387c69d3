"use client";

import { useQuoteModal, type QuotePrefill } from "@/providers/QuoteModalContext";
import { trackEvent } from "@/lib/gtag";

interface QuoteButtonProps extends Omit<QuotePrefill, "type"> {
  className?: string;
  children?: React.ReactNode;
}

export default function QuoteButton({ className, children, ...prefill }: QuoteButtonProps) {
  const { openQuoteModal } = useQuoteModal();

  return (
    <button
      type="button"
      onClick={() => {
        trackEvent("quote_open", { product: prefill.productName, model: prefill.model });
        openQuoteModal({ ...prefill, type: "quote" });
      }}
      className={className}
    >
      {children || "Request a quote"}
    </button>
  );
}
