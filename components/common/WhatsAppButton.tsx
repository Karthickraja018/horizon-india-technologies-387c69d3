"use client";

import { MessageCircle } from "lucide-react";
import { trackEvent } from "@/lib/gtag";
import { whatsappLink } from "@/lib/site";

/** Desktop WhatsApp shortcut. Static: no pulse or scale animation. */
export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink("Hi, I have an enquiry about your testing equipment.")}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_click", { source: "floating_button" })}
      className="fixed bottom-6 right-6 z-40 hidden h-12 items-center gap-2 rounded-full border border-border bg-background pl-3.5 pr-4 text-sm font-semibold text-foreground shadow-[0_4px_16px_-4px_hsl(var(--foreground)_/_0.2)] hover:border-foreground/30 md:inline-flex"
    >
      <MessageCircle className="h-5 w-5" aria-hidden />
      WhatsApp
    </a>
  );
}
