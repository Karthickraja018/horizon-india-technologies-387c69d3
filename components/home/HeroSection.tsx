"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import CatalogueSearch from "@/components/products/CatalogueSearch";
import { useQuoteModal } from "@/providers/QuoteModalContext";
import { FEATURED_SLIDES } from "@/lib/featured";
import { manufacturerBySlug } from "@/lib/manufacturers";
import { cn } from "@/lib/utils";

const SLIDE_MS = 6000;
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Hero. The page opens with a stress-strain curve, the graph every tensile test produces,
 * drawn once under the headline and ending in the fracture point. The featured instruments sit
 * on a stage with ruler edges; all eight are listed beside it so a visitor can jump to any.
 *
 * The slide timer is the progress bar itself: when its animation ends the next slide shows.
 * Hover, focus, the pause button and reduced-motion all stop it.
 */
export default function HeroSection() {
  const { openQuoteModal } = useQuoteModal();
  const slides = FEATURED_SLIDES;
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(true); // assume yes until measured: no autoplay flash
  const active = slides[index];
  const manufacturer = active.manufacturer ? manufacturerBySlug(active.manufacturer) : undefined;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const running = !paused && !hovering;
  const step = (delta: number) => setIndex((i) => (i + delta + count) % count);
  const rangeHref = `/products?view=all&q=${encodeURIComponent(active.search)}`;

  const progress = (
    <span
      key={`${active.id}-${index}`}
      aria-hidden
      onAnimationEnd={() => step(1)}
      className="slide-progress absolute inset-x-0 bottom-0 h-0.5 bg-accent"
      style={{ "--dur": `${SLIDE_MS}ms`, animationPlayState: running ? "running" : "paused" } as CSSProperties}
    />
  );

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden border-b border-border bg-surface">
      <div className="mm-grid absolute inset-0 -z-10" aria-hidden />

      <div className="mx-auto grid max-w-[1320px] gap-10 px-4 pb-28 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-x-14 lg:px-8 lg:pb-36 lg:pt-16">
        {/* Copy */}
        <div className="min-w-0">
          <h1
            id="hero-title"
            className="animate-rise font-heading text-[2.9rem] font-bold leading-[0.96] tracking-[-0.015em] text-primary sm:text-[4rem] lg:text-[4.6rem] [text-wrap:balance]"
          >
            Know what your material can take.
          </h1>
          <p className="animate-rise mt-6 max-w-[32rem] text-base leading-relaxed text-muted-foreground md:text-lg" style={delay(120)}>
            Hardness testers, universal testing machines, microscopes and profile projectors. We help you choose, supply, install and
            service them across Tamil Nadu.
          </p>

          <CatalogueSearch
            id="hero-search"
            label="Search the catalogue"
            placeholder="Search, e.g. Rockwell or microscope"
            className="animate-rise mt-8 max-w-xl"
          />
          <div className="animate-rise mt-4 flex flex-col gap-3 sm:flex-row" style={delay(300)}>
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="inline-flex h-12 items-center justify-center rounded-md bg-accent px-6 text-[15px] font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              Request a quote
            </button>
            <Link
              href="/products"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-md border border-primary/25 bg-background/80 px-6 text-[15px] font-semibold text-primary transition-colors hover:border-primary/50"
            >
              Browse the catalogue
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </div>

        {/* Stage */}
        <div
          className="animate-rise min-w-0"
          style={delay(200)}
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured equipment"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          onFocus={() => setHovering(true)}
          onBlur={() => setHovering(false)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
        >
          <div className="grid overflow-hidden rounded-[6px] border border-primary/20 bg-white shadow-[0_24px_48px_-28px_rgba(12,25,43,0.35)] lg:grid-cols-[minmax(0,1fr)_14.5rem]">
            <div className="relative min-w-0">
              <div className="ruler-x pointer-events-none absolute inset-x-0 top-0 z-10 h-[10px]" aria-hidden />
              <div className="ruler-y pointer-events-none absolute inset-y-0 left-0 z-10 w-[10px]" aria-hidden />

              {/* Photos: all slides are stacked so every change is a smooth cross-fade */}
              <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-[340px]" aria-live={running && !reduceMotion ? "off" : "polite"}>
                {slides.map((s, i) => (
                  <div
                    key={s.id}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${i + 1} of ${count}: ${s.title}`}
                    aria-hidden={i !== index}
                    className={cn(
                      "absolute inset-0 flex items-center justify-center gap-4 p-8 transition-[opacity,transform] duration-700 ease-out sm:gap-8 sm:p-10",
                      i === index ? "scale-100 opacity-100" : "pointer-events-none scale-[0.96] opacity-0",
                    )}
                  >
                    {s.images.map((img, j) => (
                      <div key={img.src} className={cn("relative h-full", s.images.length > 1 ? "w-1/2" : "w-full")}>
                        <Image
                          src={img.src}
                          alt={i === index ? img.alt : ""}
                          fill
                          priority={i === 0 && j === 0}
                          sizes="(max-width: 1024px) 80vw, 340px"
                          className="object-contain"
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              {/* Caption */}
              <div className="flex items-end gap-4 border-t border-border px-5 py-4 sm:px-6">
                <div key={active.id} className="animate-rise-sm min-w-0 flex-1">
                  <p className="font-heading text-xl font-bold leading-tight text-primary sm:text-2xl">{active.title}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                    {manufacturer && <span className="font-semibold text-foreground">{manufacturer.name}. </span>}
                    {active.blurb}
                  </p>
                </div>
                <Link href={rangeHref} className="group hidden shrink-0 items-center gap-1.5 rounded-md py-2 text-sm font-semibold text-accent hover:text-accent-hover sm:inline-flex">
                  View range
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
                </Link>
              </div>
            </div>

            {/* Index: every featured product at a glance */}
            <div className="flex min-w-0 flex-col border-t border-border lg:border-l lg:border-t-0">
              <ul aria-label="Choose equipment" className="scrollbar-none flex overflow-x-auto lg:flex-1 lg:flex-col lg:overflow-visible">
                {slides.map((s, i) => {
                  const on = i === index;
                  return (
                    <li key={s.id} className="shrink-0 lg:flex-1">
                      <button
                        type="button"
                        onClick={() => setIndex(i)}
                        aria-current={on ? "true" : undefined}
                        className={cn(
                          "relative flex h-full min-h-[44px] w-full items-center px-4 py-2.5 text-left text-sm transition-colors lg:px-5",
                          on ? "bg-surface font-semibold text-primary" : "text-muted-foreground hover:bg-surface/70 hover:text-foreground",
                        )}
                      >
                        <span className="whitespace-nowrap lg:whitespace-normal">{s.title}</span>
                        {on && !reduceMotion && progress}
                        {on && reduceMotion && <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-accent" />}
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="flex items-center justify-between gap-1 border-t border-border px-2 py-1.5">
                <Link href={rangeHref} className="inline-flex h-10 items-center rounded-md px-2 text-sm font-semibold text-accent sm:hidden">
                  View range
                </Link>
                <div className="ml-auto flex gap-1">
                  {!reduceMotion && (
                    <button
                      type="button"
                      onClick={() => setPaused((p) => !p)}
                      aria-label={paused ? "Start automatic slide change" : "Pause automatic slide change"}
                      className="flex h-10 w-10 items-center justify-center rounded-md text-primary transition-colors hover:bg-surface"
                    >
                      {paused ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}
                    </button>
                  )}
                  <button type="button" onClick={() => step(-1)} aria-label="Previous slide" className="flex h-10 w-10 items-center justify-center rounded-md text-primary transition-colors hover:bg-surface">
                    <ChevronLeft className="h-5 w-5" aria-hidden />
                  </button>
                  <button type="button" onClick={() => step(1)} aria-label="Next slide" className="flex h-10 w-10 items-center justify-center rounded-md text-primary transition-colors hover:bg-surface">
                    <ChevronRight className="h-5 w-5" aria-hidden />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <StressStrainCurve />
    </section>
  );
}

/**
 * A stress-strain curve drawn along the foot of the hero: elastic climb, yield, strain
 * hardening, necking and fracture. Decorative, so hidden from assistive tech.
 */
function StressStrainCurve() {
  return (
    <>
      {/* the strain axis runs the full width, whatever the curve's own size */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-[2px] h-px bg-primary/15" />
      <svg
        aria-hidden
        focusable="false"
        viewBox="0 0 1200 130"
        preserveAspectRatio="xMaxYMax meet"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full sm:h-24 lg:h-32"
      >
        <g transform="translate(0 3)">
          <line x1="1030" y1="82" x2="1030" y2="124" stroke="hsl(215 56% 11% / 0.25)" strokeWidth="1" strokeDasharray="3 4" />
          <path
            d="M0,124 L230,44 C262,32 292,28 330,30 C380,32 430,38 520,30 C640,20 780,12 880,12 C950,12 990,24 1018,52 L1030,82"
            pathLength={1}
            fill="none"
            stroke="hsl(215 56% 11%)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="curve-line"
          />
          <circle cx="1030" cy="82" r="9" fill="none" stroke="hsl(20 90% 48%)" strokeWidth="1.5" className="curve-ring" />
          <circle cx="1030" cy="82" r="5" fill="hsl(20 90% 48%)" className="curve-point" />
        </g>
      </svg>
    </>
  );
}
