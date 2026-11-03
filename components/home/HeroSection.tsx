"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ChevronRight, ChevronLeft, ArrowRight, Pause, Play, Sparkles, ShieldCheck, Cpu } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useQuoteModal } from "@/providers/QuoteModalContext";
import industrialLabHero from "@/assets/hero_industrial_lab.png";
import AnimatedSection from "@/components/common/AnimatedSection";
import { products as fallbackProducts } from "@/constants/data";

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 240 : -240,
    opacity: 0,
    scale: 0.96,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { type: "spring", stiffness: 280, damping: 28 },
      opacity: { duration: 0.35 },
      scale: { duration: 0.35 },
    },
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 240 : -240,
    opacity: 0,
    scale: 0.96,
    transition: {
      x: { type: "spring", stiffness: 280, damping: 28 },
      opacity: { duration: 0.25 },
      scale: { duration: 0.25 },
    },
  }),
};

export default function HeroSection() {
  const { openQuoteModal } = useQuoteModal();

  const featuredProducts = useMemo(() => {
    return fallbackProducts.slice(0, 5);
  }, []);

  const [[page, direction], setPage] = useState<[number, number]>([0, 0]);
  const [isPlaying, setIsPlaying] = useState(true);

  const activeIndex = Math.abs(page % featuredProducts.length);
  const currentProduct = featuredProducts[activeIndex];

  const paginate = useCallback((newDirection: number) => {
    setPage(([prevPage]) => [prevPage + newDirection, newDirection]);
  }, []);

  // Auto-play interval
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      paginate(1);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPlaying, paginate]);

  return (
    <section className="relative w-full overflow-hidden bg-slate-50/50 pt-10 md:pt-16 pb-12 md:pb-20 flex items-center min-h-[80vh] md:min-h-[85vh]">
      {/* Background Image & Gradient Overlay */}
      <div className="hidden lg:block absolute inset-0 z-0">
        <motion.div
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="w-full h-full relative"
        >
          <Image
            src={industrialLabHero}
            alt="Industrial Material Testing Lab"
            fill
            className="object-cover object-center opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 via-45% to-background/30" />
        </motion.div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Headline & Value Proposition */}
          <div className="lg:col-span-7 max-w-2xl text-left">
            <AnimatedSection>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 mb-5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600" />
                </span>
                <span className="text-xs font-bold tracking-wider uppercase text-blue-700">
                  NABL Accredited Testing Instruments
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-slate-900 leading-[1.1] mb-6">
                Tamil Nadu's Premier Material Testing{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 block sm:inline">
                  Equipment Supplier.
                </span>

              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-xl">
                Delivering high-precision testing machinery, metrology instruments, and certified calibration support for foundries, automotive, aerospace, and manufacturing leaders across South India.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-10 w-full">
                <button
                  type="button"
                  onClick={() => openQuoteModal({ productName: currentProduct.name })}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20 active:scale-95 transition-all flex items-center justify-center gap-2 group"
                >
                  Request a Quote
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <Link
                  href="/products"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl text-sm font-bold border border-slate-200 bg-white/90 hover:bg-white hover:border-slate-300 text-slate-800 shadow-xs transition-all flex items-center justify-center gap-2 group"
                >
                  Explore Full Catalogue
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-slate-500" />
                </Link>
              </div>


              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-6 border-t border-slate-200/80">
                {[
                  { icon: ShieldCheck, text: "NABL ACCREDITED" },
                  { icon: Cpu, text: "ISO/IEC 17025" },
                  { icon: CheckCircle2, text: "25+ YEARS EXP." },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs sm:text-sm font-bold tracking-wider text-slate-700">
                    <item.icon className="w-4 h-4 text-blue-600" />
                    {item.text}
                  </div>
                ))}
              </div>

            </AnimatedSection>
          </div>

          {/* Right Column: Production-Grade Product Showcase Card */}
          <div className="lg:col-span-5 w-full">
            <AnimatedSection delay={0.15}>
              <div
                className="relative bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-6 shadow-[0_20px_50px_rgba(15,23,42,0.1)] overflow-hidden"
                onMouseEnter={() => setIsPlaying(false)}
                onMouseLeave={() => setIsPlaying(true)}
              >
                {/* Header Bar */}
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-blue-600" />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Featured Equipment ({activeIndex + 1}/{featuredProducts.length})
                    </span>
                  </div>

                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                    aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Slideshow Container */}
                <div className="relative min-h-[330px] flex flex-col justify-between overflow-hidden">
                  <AnimatePresence custom={direction} mode="wait">
                    <motion.div
                      key={page}
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      className="w-full flex flex-col"
                    >
                      {/* Product Image Frame */}
                      <div className="relative w-full h-48 sm:h-52 rounded-2xl bg-gradient-to-br from-slate-50 via-slate-100/60 to-blue-50/40 p-4 border border-slate-100 flex items-center justify-center overflow-hidden mb-4 group">
                        <Image
                          src={currentProduct.image}
                          alt={currentProduct.name}
                          fill
                          className="object-contain p-2 drop-shadow-md group-hover:scale-105 transition-transform duration-500"
                          priority
                          sizes="(max-width: 768px) 100vw, 400px"
                        />
                        <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm border border-slate-200/90 px-3 py-1 rounded-full text-[11px] font-bold text-slate-800 shadow-xs">
                          {currentProduct.category}
                        </span>
                      </div>

                      {/* Product Info */}
                      <div className="w-full text-left">
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <h3 className="font-bold text-lg text-slate-900 line-clamp-1">
                            {currentProduct.name}
                          </h3>
                          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-mono border border-blue-100 flex-shrink-0">
                            {currentProduct.model}
                          </span>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 mb-3.5 leading-relaxed">
                          {currentProduct.description}
                        </p>

                        {/* Feature Badges */}
                        <div className="flex flex-wrap gap-1.5 mb-2">
                          {currentProduct.features.slice(0, 3).map((feat, idx) => (
                            <span
                              key={idx}
                              className="text-[11px] font-semibold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md"
                            >
                              {feat}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Footer Controls */}
                <div className="flex items-center justify-between pt-4 mt-2 border-t border-slate-100">
                  {/* Indicator Dots */}
                  <div className="flex items-center gap-1.5">
                    {featuredProducts.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          const dir = idx > activeIndex ? 1 : -1;
                          setPage([idx, dir]);
                        }}
                        className={[
                          "h-2 rounded-full transition-all duration-300",
                          idx === activeIndex
                            ? "w-6 bg-blue-600"
                            : "w-2 bg-slate-200 hover:bg-slate-300",
                        ].join(" ")}
                        aria-label={`Go to slide ${idx + 1}`}
                      />
                    ))}
                  </div>

                  {/* Nav Arrows & Action CTA */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => paginate(-1)}
                      className="p-2 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-xs active:scale-90 transition-all"
                      aria-label="Previous product"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => paginate(1)}
                      className="p-2 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-xs active:scale-90 transition-all"
                      aria-label="Next product"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    <Link
                      href={`/products/${currentProduct.categorySlug}/${currentProduct.slug}`}
                      className="ml-2 inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700"
                    >
                      Details
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>

        </div>
      </div>
    </section>
  );
}
