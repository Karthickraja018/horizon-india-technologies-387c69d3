"use client";

import { useEffect } from "react";
import Link from "next/link";
import { CONTACT, whatsappLink } from "@/lib/site";

/** Shown when a page cannot load its data (usually the catalogue service is briefly unavailable). */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="max-w-xl">
        <p className="text-sm font-semibold text-accent">Temporarily unavailable</p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-primary md:text-4xl">
          This page could not be loaded
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Our catalogue service did not respond. Try again in a moment. If you need a quotation or service now, call or
          message us and we will help directly.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={reset} className="btn-primary h-12 px-6 text-[15px]">
            Try again
          </button>
          <a href={CONTACT.phoneHref} className="btn-outline h-12 px-6 text-[15px]">
            Call {CONTACT.phoneDisplay}
          </a>
          <a
            href={whatsappLink("Hi, your website catalogue did not load. I have an enquiry.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center px-2 text-[15px] font-semibold text-accent hover:text-accent-hover hover:underline underline-offset-2"
          >
            WhatsApp us
          </a>
        </div>
        <p className="mt-10 text-sm text-muted-foreground">
          Or go to the <Link href="/" className="font-semibold text-foreground underline underline-offset-2">home page</Link>.
        </p>
      </div>
    </div>
  );
}
