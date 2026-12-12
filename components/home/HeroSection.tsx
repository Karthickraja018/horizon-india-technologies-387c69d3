"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useQuoteModal } from "@/providers/QuoteModalContext";
import { SHOWROOM } from "@/lib/showroom";
import { cn } from "@/lib/utils";

const AUTO_MS = 6500;
const PHOTO_SIZES = "(min-width: 1320px) 350px, (min-width: 1024px) calc(29.167vw - 35px), (min-width: 640px) calc(50vw - 24px), calc(62vw - 20px)";
/** Signed distance of slide `i` from the current one, the short way round: -2 .. 3. */
const offsetOf = (i: number, current: number, n: number) => {
  let d = (((i - current) % n) + n) % n;
  if (d > n / 2) d -= n;
  return d;
};
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Hero: a showroom. Six machines slide through one at a time; only the previous and next wait
 * at the sides, and dots mark the rest.
 * Where a 3D model exists (public/models/<id>.glb) the visitor can drag to turn it; otherwise
 * the product photo tilts toward the pointer. Either way the machine casts a soft shadow.
 *
 * The active dot fills as the autoplay timer runs. Hover, focus and reduced-motion stop it. Swipe, tap a side machine, or use the arrows.
 */
export default function HeroSection({ models = {} }: { models?: Record<string, string> }) {
  const { openQuoteModal } = useQuoteModal();
  const machines = SHOWROOM;
  const count = machines.length;
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const swipeFrom = useRef<number | null>(null);
  const active = machines[index];
  const hasModels = Object.keys(models).length > 0;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // The 3D viewer is a web component; load it only when there is a model to show.
  useEffect(() => {
    if (hasModels) void import("@google/model-viewer");
  }, [hasModels]);

  const [cycle, setCycle] = useState(0); // restarts the dot timer when a visitor picks a machine
  const step = useCallback((delta: number) => {
    setIndex((i) => (i + delta + count) % count);
    setCycle((c) => c + 1);
  }, [count]);

  // Autoplay. The dot's fill is only the picture of this timer; both restart whenever the
  // visitor picks a machine or moves the pointer off the hero.
  useEffect(() => {
    if (hovering || reduceMotion) return;
    const t = window.setTimeout(() => step(1), AUTO_MS);
    return () => window.clearTimeout(t);
  }, [hovering, reduceMotion, index, cycle, step]);

  // Tilt: the photo turns a few degrees toward the pointer and its shadow moves the other way.
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--ry", String(((e.clientX - r.left) / r.width - 0.5) * 2));
    el.style.setProperty("--rx", String(((e.clientY - r.top) / r.height - 0.5) * 2));
  };
  const onLeave = () => {
    stageRef.current?.style.setProperty("--ry", "0");
    stageRef.current?.style.setProperty("--rx", "0");
  };

  const go = (i: number) => {
    setIndex(i);
    setCycle((c) => c + 1);
  };

  const rangeHref = `/products?view=all&q=${encodeURIComponent(active.search)}`;

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden border-b border-border bg-surface">
      <div
        className="mx-auto grid max-w-[1320px] gap-x-14 gap-y-8 px-4 pb-8 pt-8 sm:px-6 sm:pb-12 sm:pt-14 lg:grid-cols-[5fr_7fr] lg:grid-rows-[auto_1fr] lg:px-8 lg:pb-16 lg:pt-16"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onFocus={() => setHovering(true)}
        onBlur={() => setHovering(false)}
      >
        {/* Headline */}
        <div className="min-w-0 lg:self-end">
          <h1
            id="hero-title"
            className="animate-rise font-heading text-[2.7rem] font-bold leading-[1] tracking-[-0.015em] text-primary sm:text-[4rem] lg:text-[4.4rem] [text-wrap:balance]"
          >
            Know what your material can take.
          </h1>
          <p className="animate-rise mt-5 max-w-[30rem] text-base leading-relaxed text-muted-foreground md:text-lg" style={delay(100)}>
            Hardness testers, universal testing machines, microscopes and profile projectors. We help you choose, supply, install and service
            them across Tamil Nadu.
          </p>
        </div>

        {/* Stage: no frame. The machine stands on the page; its neighbours wait at the sides. */}
        <div className="animate-rise min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1" style={delay(150)}>
          <div
            ref={stageRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured machines"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") step(1);
              if (e.key === "ArrowLeft") step(-1);
            }}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            onPointerDown={(e) => {
              swipeFrom.current = e.pointerType === "touch" ? e.clientX : null;
            }}
            onPointerUp={(e) => {
              if (swipeFrom.current === null) return;
              const dx = e.clientX - swipeFrom.current;
              swipeFrom.current = null;
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            }}
            className="relative h-[310px] overflow-hidden bg-surface [--off:0.92] [--rx:0] [--ry:0] [--w:62%] [touch-action:pan-y] [mask-image:linear-gradient(90deg,transparent_0,#000_9%,#000_91%,transparent_100%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:h-[420px] sm:[--off:0.78] sm:[--w:50%] lg:h-[500px]"
          >
            {/* a faint pool of light behind the machine: depth without a box */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{ background: "radial-gradient(ellipse 46% 58% at 50% 46%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0) 72%)" }}
            />
            {machines.map((m, i) => {
              const d = offsetOf(i, index, count);
              const on = d === 0;
              const side = Math.abs(d) === 1;
              const model = models[m.id];
              return (
                <div
                  key={m.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${count}: ${m.title}`}
                  aria-hidden={!on}
                  onClick={side ? () => setIndex(i) : undefined}
                  className={cn(
                    "absolute bottom-0 left-1/2 top-0 w-[var(--w)] [transition:transform_950ms_cubic-bezier(0.65,0,0.2,1),opacity_950ms_ease]",
                    // on a phone the neighbours would only show as slivers, so they stay hidden
                    side && "cursor-pointer max-sm:!pointer-events-none max-sm:!opacity-0",
                    !model && m.photoOnWhite && "mix-blend-multiply",
                  )}
                  style={{
                    ["--d" as string]: d,
                    transform: `translateX(calc(-50% + var(--d) * var(--off) * 100%)) scale(${on ? 1 : side ? 0.6 : 0.4})`,
                    opacity: on ? 1 : side ? 0.5 : 0,
                    zIndex: on ? 30 : side ? 20 : 10,
                    pointerEvents: on || side ? "auto" : "none",
                  }}
                >
                  {model ? (
                    Math.abs(d) <= 1 && (
                      <model-viewer
                        src={model}
                        alt={m.images[0].alt}
                        camera-controls=""
                        camera-orbit="30deg 74deg 135%"
                        auto-rotate={on && !reduceMotion ? "" : undefined}
                        rotation-per-second="16deg"
                        shadow-intensity="1.15"
                        shadow-softness="0.85"
                        exposure="1.05"
                        interaction-prompt="none"
                        disable-zoom=""
                        tabindex={on ? 0 : -1}
                        style={{
                          width: "100%",
                          height: "100%",
                          background: "transparent",
                          pointerEvents: on ? "auto" : "none",
                          ["--poster-color" as string]: "transparent",
                        }}
                      />
                    )
                  ) : (
                    <>
                      {/* contact shadow: a flat ellipse on the ground that drifts against the tilt */}
                      <div
                        aria-hidden
                        className="absolute bottom-[10%] left-1/2 h-[7%] w-[88%] rounded-[50%] blur-[8px] transition-transform duration-200 ease-out"
                        style={{
                          background: "radial-gradient(ellipse at center, rgba(12,25,43,0.4) 0%, rgba(12,25,43,0) 70%)",
                          transform: on ? "translateX(calc(-50% + var(--ry) * -18px))" : "translateX(-50%)",
                        }}
                      />
                      <div
                        className="absolute inset-x-0 bottom-[15%] top-[6%] transition-transform duration-200 ease-out"
                        style={{ transform: on ? "perspective(1000px) rotateY(calc(var(--ry) * 7deg)) rotateX(calc(var(--rx) * -4deg))" : undefined }}
                      >
                        <Image
                          src={m.photo}
                          alt={on ? m.images[0].alt : ""}
                          fill
                          priority={i === 0}
                          sizes={PHOTO_SIZES}
                          quality={90}
                          className={cn("object-contain", !m.photoOnWhite && "drop-shadow-[0_14px_16px_rgba(12,25,43,0.16)]")}
                          draggable={false}
                        />
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          {/* Pager: arrows and one dot per machine. The active dot fills as the timer runs. */}
          <div className="mt-2 flex items-center justify-center gap-1">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous machine"
              className="flex h-11 w-11 items-center justify-center rounded-full text-primary/70 transition-colors hover:bg-primary/5 hover:text-primary"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <ul aria-label="Choose a machine" className="flex items-center">
              {machines.map((m, i) => {
                const on = i === index;
                return (
                  <li key={m.id}>
                    <button
                      type="button"
                      onClick={() => go(i)}
                      aria-label={m.title}
                      aria-current={on ? "true" : undefined}
                      className="group flex h-11 items-center justify-center px-1.5"
                    >
                      <span
                        className={cn(
                          "relative block h-2 overflow-hidden rounded-full transition-[width,background-color] duration-500 ease-out",
                          on ? "w-10 bg-primary/20" : "w-2 bg-primary/25 group-hover:bg-primary/50",
                        )}
                      >
                        {on &&
                          (reduceMotion || hovering ? (
                            <span className="absolute inset-0 bg-accent" />
                          ) : (
                            <span
                              key={`${i}-${cycle}`}
                              className="dot-fill absolute inset-0 bg-accent"
                              style={{ ["--dur" as string]: `${AUTO_MS}ms` }}
                            />
                          ))}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next machine"
              className="flex h-11 w-11 items-center justify-center rounded-full text-primary/70 transition-colors hover:bg-primary/5 hover:text-primary"
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>

        {/* The machine on show */}
        <div className="min-w-0 lg:self-start">
          <div className="border-t border-primary/15 pt-6">
            {/* All six texts share one cell; the active one fades and drifts in while the old one
                fades out, so nothing is re-created and the block never jumps in height. */}
            <div className="grid" aria-live="polite">
              {machines.map((m, i) => {
                const on = i === index;
                return (
                  <div
                    key={m.id}
                    aria-hidden={!on}
                    className={cn(
                      "col-start-1 row-start-1 transition-[opacity,transform,filter] duration-[650ms] ease-[cubic-bezier(0.65,0,0.2,1)]",
                      on ? "translate-y-0 opacity-100 blur-0 delay-200" : "pointer-events-none translate-y-2 opacity-0 blur-[3px]",
                    )}
                  >
                    <p className="font-heading text-2xl font-bold leading-tight text-primary sm:text-3xl">{m.title}</p>
                    <p className="mt-2 max-w-[30rem] text-[15px] leading-relaxed text-muted-foreground">{m.blurb}</p>
                  </div>
                );
              })}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openQuoteModal({ productName: active.title })}
                className="inline-flex h-12 items-center justify-center rounded-md bg-accent px-6 text-[15px] font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
              >
                Get a quote
              </button>
              <Link
                href={rangeHref}
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-md border border-primary/25 bg-background/80 px-6 text-[15px] font-semibold text-primary transition-colors hover:border-primary/50"
              >
                View range
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
