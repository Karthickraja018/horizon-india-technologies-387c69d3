"use client";

import { Download } from "lucide-react";
import { trackEvent } from "@/lib/gtag";
import { cn } from "@/lib/utils";

export default function BrochureLink({
  href,
  product,
  label = "Download brochure (PDF)",
  className,
}: {
  href: string;
  product: string;
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      download
      onClick={() => trackEvent("datasheet_download", { product })}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-md border border-input bg-background px-5 text-sm font-semibold text-foreground hover:border-foreground/40 hover:bg-surface",
        className,
      )}
    >
      <Download className="h-4 w-4" aria-hidden /> {label}
      <span className="sr-only"> for {product}</span>
    </a>
  );
}
