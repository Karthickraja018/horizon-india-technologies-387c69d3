"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { trackEvent } from "@/lib/gtag";

/**
 * Copies the current address, which carries the selected model (?variant=), so a colleague
 * opens the same configuration. Uses the system share sheet where there is one.
 */
export default function ShareLink({ title, model }: { title: string; model?: string }) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    trackEvent("share_product", { product: title, model });
    try {
      if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
        await navigator.share({ title: model ? `${title}, model ${model}` : title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      /* share sheet dismissed or clipboard blocked */
    }
  };

  return (
    <button
      type="button"
      onClick={share}
      className="inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-accent hover:text-accent-hover hover:underline underline-offset-2"
    >
      {copied ? <Check className="h-4 w-4" aria-hidden /> : <Link2 className="h-4 w-4" aria-hidden />}
      <span aria-live="polite">{copied ? "Link copied" : model ? "Share this model" : "Share"}</span>
    </button>
  );
}
