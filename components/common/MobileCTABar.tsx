"use client";

import { MessageCircle, Phone } from "lucide-react";
import { useQuoteModal } from "@/providers/QuoteModalContext";
import { CONTACT, whatsappLink } from "@/lib/site";
import { trackEvent } from "@/lib/gtag";

/** Phone-only action bar. Layout reserves `pb-20` under the page for it. */
export default function MobileCTABar() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <div className="mobile-safe-bottom fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 border-t border-border bg-background px-4 pt-3 md:hidden">
      <a
        href={whatsappLink("Hi, I have an enquiry about your testing equipment.")}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("whatsapp_click", { source: "mobile_bar" })}
        aria-label="WhatsApp us"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-border text-foreground"
      >
        <MessageCircle className="h-5 w-5" aria-hidden />
      </a>
      <a href={CONTACT.phoneHref} aria-label={`Call ${CONTACT.phoneDisplay}`} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-border text-foreground">
        <Phone className="h-5 w-5" aria-hidden />
      </a>
      <button
        type="button"
        onClick={() => openQuoteModal()}
        className="flex h-12 flex-1 items-center justify-center rounded-md bg-primary text-base font-semibold text-primary-foreground"
      >
        Request a quote
      </button>
    </div>
  );
}
