"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useQuoteModal } from "@/providers/QuoteModalContext";
import type { CatalogueStats } from "@/lib/catalogue";
import type { Category } from "@/types";

interface HeroSectionProps {
  /** Categories in showcase order. */
  categories: Category[];
  index: number;
  onIndexChange: (index: number) => void;
  stats: CatalogueStats;
}

export default function HeroSection({ categories, index, onIndexChange, stats }: HeroSectionProps) {
  const { openQuoteModal } = useQuoteModal();
  const count = categories.length;
  const active = categories[index] ?? categories[0];

  const step = (delta: number) => {
    if (count > 0) onIndexChange((index + delta + count) % count);
  };

  return (
    <section aria-labelledby="hero-title" className="border-b border-border bg-surface">
      <div className="mx-auto grid max-w-[1320px] gap-8 px-4 py-10 sm:px-6 sm:py-12 md:gap-10 lg:grid-cols-[5fr_6fr] lg:gap-x-12 lg:px-8 lg:py-16">
        <div className="flex min-w-0 flex-col justify-center">
          <p className="text-sm font-semibold text-accent">Material testing &amp; inspection equipment · Tamil Nadu</p>
          <h1
            id="hero-title"
            className="mt-3 font-heading text-[2.25rem] font-extrabold leading-[1.05] tracking-[-0.025em] text-primary sm:text-5xl lg:text-[3.4rem] [text-wrap:balance]"
          >
            Testing equipment for quality labs and production floors
          </h1>
          <p className="mt-5 max-w-[36rem] text-base leading-relaxed text-muted-foreground md:text-lg">
            Hardness testers, universal testing machines, impact testers, microscopes and profile projectors. Supplied,
            installed and calibrated by our engineers from Karur and Coimbatore.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/products"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 text-[15px] font-semibold text-primary-foreground hover:bg-primary/90"
            >
              Browse the catalogue
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="inline-flex h-12 items-center justify-center rounded-md border border-primary/25 bg-background px-6 text-[15px] font-semibold text-primary hover:border-primary/50"
            >
              Request a quote
            </button>
          </div>

          {count > 0 && (
            <dl className="mt-9 grid max-w-md grid-cols-3 divide-x divide-border border-y border-border py-4">
              {[
                { label: "Models", value: stats.models },
                { label: "Instruments", value: stats.instruments },
                { label: "Categories", value: stats.categories },
              ].map((s, i) => (
                <div key={s.label} className={i === 0 ? "pr-4" : "px-4"}>
                  <dt className="text-sm text-muted-foreground">{s.label}</dt>
                  <dd className="mt-0.5 font-heading text-2xl font-bold tabular-nums text-primary">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        {/* Category showcase: manual only, no autoplay */}
        {active && (
          <div
            className="min-w-0 self-center"
            role="region"
            aria-roledescription="carousel"
            aria-label="Equipment categories"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") step(1);
              if (e.key === "ArrowLeft") step(-1);
            }}
          >
            <div className="overflow-hidden rounded-lg border border-border bg-background">
              <div className="relative aspect-[4/3] bg-white sm:aspect-[16/11] lg:aspect-auto lg:h-[460px]">
                {active.image && (
                  <div key={active.slug} className="absolute inset-0 animate-fade-in">
                    <Image
                      src={active.image}
                      alt={`${active.name}: example instrument`}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 1024px) 100vw, 720px"
                      className="object-contain p-4 mix-blend-multiply sm:p-6"
                    />
                  </div>
                )}
                {count > 1 && (
                  <span className="absolute right-3 top-3 rounded-md border border-border bg-background px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
                    {index + 1} / {count}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3 border-t border-border px-4 py-3 sm:px-5 sm:py-4">
                <div className="min-w-0 flex-1" aria-live="polite">
                  <p className="truncate font-heading text-base font-bold leading-snug text-primary sm:text-lg">{active.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {active.modelCount} {active.modelCount === 1 ? "model" : "models"}
                  </p>
                </div>
                <Link
                  href={`/products/${active.slug}`}
                  className="group hidden shrink-0 items-center gap-1.5 rounded-md px-2 py-2 text-sm font-semibold text-accent hover:text-accent-hover sm:inline-flex"
                >
                  View range
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </Link>
                {count > 1 && (
                  <div className="flex shrink-0 gap-1.5 sm:border-l sm:border-border sm:pl-3">
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label="Previous category"
                      className="flex h-11 w-11 items-center justify-center rounded-md border border-border text-primary hover:border-primary/40"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden />
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label="Next category"
                      className="flex h-11 w-11 items-center justify-center rounded-md border border-border text-primary hover:border-primary/40"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden />
                    </button>
                  </div>
                )}
              </div>
              <Link
                href={`/products/${active.slug}`}
                className="flex min-h-[48px] items-center justify-between border-t border-border px-4 text-sm font-semibold text-accent sm:hidden"
              >
                View {active.name.toLowerCase()} range
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
