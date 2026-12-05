"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";
import { useQuoteModal } from "@/providers/QuoteModalContext";
import type { Category } from "@/types";

interface HeroSectionProps {
  /** Categories in showcase order. */
  categories: Category[];
  index: number;
  onIndexChange: (index: number) => void;
  totalInstruments: number;
  /** Models (variants) per category slug, from the product data. */
  modelCounts: Record<string, number>;
}

export default function HeroSection({ categories, index, onIndexChange, totalInstruments, modelCounts }: HeroSectionProps) {
  const { openQuoteModal } = useQuoteModal();
  const reduceMotion = useReducedMotion();
  const count = categories.length;
  const active = categories[index] ?? categories[0];
  const models = active ? modelCounts[active.slug] ?? active.productCount : 0;

  const step = (delta: number) => {
    if (count > 0) onIndexChange((index + delta + count) % count);
  };

  return (
    <section aria-labelledby="hero-title" className="bg-surface border-b border-border">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-14">
        <div className="grid gap-8 md:gap-10 lg:grid-cols-[45fr_55fr] lg:gap-x-12 xl:gap-x-16 lg:gap-y-8">
          {/* Copy and actions */}
          <div className="lg:col-start-1 lg:row-start-1 lg:self-end min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-hero-accent">
              Precision testing &amp; measurement
            </p>
            <h1
              id="hero-title"
              className="mt-4 font-heading text-[2.25rem] leading-[1.06] sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-[-0.03em] text-primary [text-wrap:balance]"
            >
              Engineered for precision. <br className="hidden sm:block" />
              Built for performance.
            </h1>
            <p className="mt-5 max-w-[34rem] text-base md:text-lg leading-relaxed text-muted-foreground">
              Industrial testing and measurement equipment for manufacturing, research laboratories and quality
              control. Supplied, installed and calibrated by our engineers in Tamil Nadu.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <Link
                href="#explore"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-lg bg-primary text-[15px] font-semibold text-primary-foreground hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Explore Products
                <ArrowRight className="w-4 h-4" aria-hidden />
              </Link>
              <button
                type="button"
                onClick={() => openQuoteModal()}
                className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-lg border border-primary/20 bg-background text-[15px] font-semibold text-primary hover:border-primary/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Request a Quote
              </button>
            </div>
          </div>

          {/* Product showcase: manual only, no autoplay */}
          <div
            className="lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center min-w-0"
            role="region"
            aria-roledescription="carousel"
            aria-label="Equipment showcase"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") step(1);
              if (e.key === "ArrowLeft") step(-1);
            }}
          >
            <div className="overflow-hidden rounded-xl border border-border bg-background shadow-[0_1px_2px_rgba(12,25,43,0.04),0_12px_32px_-16px_rgba(12,25,43,0.18)]">
              <div className="showcase-grid relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-auto lg:h-[400px] xl:h-[430px]">
                <AnimatePresence mode="wait" initial={false}>
                  {active?.image && (
                    <motion.div
                      key={active.slug}
                      className="absolute inset-0"
                      initial={reduceMotion ? false : { opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, x: -16 }}
                      transition={{ duration: 0.28, ease: "easeOut" }}
                    >
                      <Image
                        src={active.image}
                        alt={active.name}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 700px"
                        className="object-contain mix-blend-multiply p-5 sm:p-8"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
                {count > 1 && (
                  <span className="absolute right-3 top-3 rounded-md border border-border bg-background/90 px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
                    {index + 1} / {count}
                  </span>
                )}
              </div>

              {active && (
                <div className="flex items-center gap-3 border-t border-border px-4 py-3 sm:px-5 sm:py-4">
                  <div className="min-w-0 flex-1" aria-live="polite">
                    <p className="font-heading text-base sm:text-lg font-bold leading-snug text-primary truncate">{active.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {models} {models === 1 ? "model" : "models"} available
                    </p>
                  </div>
                  <Link
                    href={`/products/${active.slug}`}
                    className="group hidden sm:inline-flex items-center gap-1.5 shrink-0 rounded-md px-2 py-2 text-sm font-semibold text-hero-accent hover:text-hero-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    View range
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                  {count > 1 && (
                    <div className="flex shrink-0 gap-1.5 sm:border-l sm:border-border sm:pl-3">
                      <button
                        type="button"
                        onClick={() => step(-1)}
                        aria-label="Previous category"
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-primary hover:bg-surface hover:border-primary/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <ChevronLeft className="h-5 w-5" aria-hidden />
                      </button>
                      <button
                        type="button"
                        onClick={() => step(1)}
                        aria-label="Next category"
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-primary hover:bg-surface hover:border-primary/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <ChevronRight className="h-5 w-5" aria-hidden />
                      </button>
                    </div>
                  )}
                </div>
              )}
              {active && (
                <Link
                  href={`/products/${active.slug}`}
                  className="sm:hidden flex items-center justify-between border-t border-border px-4 min-h-[48px] text-sm font-semibold text-hero-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                >
                  View range
                  <ArrowRight className="w-4 h-4" aria-hidden />
                </Link>
              )}
            </div>
          </div>

          {/* Catalogue facts, derived from CMS data */}
          <dl className="lg:col-start-1 lg:row-start-2 lg:self-start grid grid-cols-3 divide-x divide-border border-y border-border py-4 lg:py-5">
            <div className="pr-3 sm:pr-5">
              <dt className="text-xs sm:text-sm text-muted-foreground">Instruments</dt>
              <dd className="mt-0.5 font-heading text-xl sm:text-2xl font-bold tabular-nums text-primary">{totalInstruments}</dd>
            </div>
            <div className="px-3 sm:px-5">
              <dt className="text-xs sm:text-sm text-muted-foreground">Categories</dt>
              <dd className="mt-0.5 font-heading text-xl sm:text-2xl font-bold tabular-nums text-primary">{count}</dd>
            </div>
            <div className="pl-3 sm:pl-5 min-w-0">
              <dt className="text-xs sm:text-sm text-muted-foreground">Calibration</dt>
              <dd className="mt-1 sm:mt-1.5">
                <Link
                  href="/services"
                  className="inline-flex items-start gap-1.5 text-sm sm:text-[15px] leading-snug font-semibold text-primary hover:text-hero-accent transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ShieldCheck className="w-4 h-4 mt-0.5 shrink-0 text-hero-accent" aria-hidden />
                  Support &amp; service
                </Link>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
