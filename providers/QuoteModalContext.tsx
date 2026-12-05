"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from "react";

export interface QuotePrefill {
  /** CMS product id, so the lead links to the product. */
  productId?: string;
  productName?: string;
  model?: string;
  category?: string;
  /** Defaults to a product quotation. */
  type?: "quote" | "consultation";
}

interface QuoteModalContextValue {
  isOpen: boolean;
  prefill: QuotePrefill | null;
  openQuoteModal: (prefill?: QuotePrefill) => void;
  closeQuoteModal: () => void;
  /** Element focused when the dialog opened; focus goes back to it on close. */
  returnFocus: MutableRefObject<HTMLElement | null>;
}

const QuoteModalContext = createContext<QuoteModalContextValue | undefined>(undefined);

export const QuoteModalProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState<QuotePrefill | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const openQuoteModal = useCallback((nextPrefill?: QuotePrefill) => {
    // The dialog is opened from many buttons without a Radix trigger, so remember the opener.
    returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setPrefill(nextPrefill ?? null);
    setIsOpen(true);
  }, []);

  const closeQuoteModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  const value = useMemo(
    () => ({
      isOpen,
      prefill,
      openQuoteModal,
      closeQuoteModal,
      returnFocus,
    }),
    [isOpen, prefill, openQuoteModal, closeQuoteModal],
  );

  return <QuoteModalContext.Provider value={value}>{children}</QuoteModalContext.Provider>;
};

export const useQuoteModal = () => {
  const context = useContext(QuoteModalContext);
  if (!context) {
    throw new Error("useQuoteModal must be used within QuoteModalProvider");
  }
  return context;
};
