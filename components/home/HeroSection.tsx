"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useQuoteModal } from "@/providers/QuoteModalContext";

// Background
import industrialLabHero from "@/assets/hero_industrial_lab.png";

// Product Images
import utmImage from "@/assets/products/electromechanical-utm.png";
import cmmImage from "@/assets/products/profile-projector.png"; // Fallback for Metrology/CMM
import hardnessImage from "@/assets/products/rockwell-hardness-tester.png";
import microscopeImage from "@/assets/products/metallurgical-microscope.png";

const slides = [
  {
    id: 1,
    category: "FEATURED TESTING EQUIPMENT",
    title: "Universal Testing Machine",
    description: "High-precision tensile, compression and flexural testing solutions designed for industrial and laboratory applications.",
    capabilities: ["Tensile Testing", "Compression Testing", "Flexural Testing"],
    image: utmImage,
    primaryCta: { label: "Request a Quote", productName: "Universal Testing Machine" },
    secondaryCta: { label: "View Product", href: "/products" }
  },
  {
    id: 2,
    category: "PRECISION METROLOGY",
    title: "Coordinate Measuring Machine",
    description: "Advanced dimensional inspection solutions for accurate measurement of complex and critical industrial components.",
    capabilities: ["Dimensional Inspection", "Reverse Engineering", "Quality Control"],
    image: cmmImage, 
    primaryCta: { label: "Request a Quote", productName: "Coordinate Measuring Machine" },
    secondaryCta: { label: "View Product", href: "/products" }
  },
  {
    id: 3,
    category: "MATERIAL TESTING",
    title: "Hardness Testing Machine",
    description: "Reliable and accurate hardness testing solutions for quality control and material analysis.",
    capabilities: ["Rockwell Hardness", "Brinell Hardness", "Vickers Micro-Hardness"],
    image: hardnessImage,
    primaryCta: { label: "Request a Quote", productName: "Hardness Testing Machine" },
    secondaryCta: { label: "View Product", href: "/products" }
  },
  {
    id: 4,
    category: "MATERIAL ANALYSIS",
    title: "Metallurgical Microscope",
    description: "High-quality microscopic analysis for examining material structures and identifying defects.",
    capabilities: ["Microstructural Analysis", "Grain Size Measurement", "Defect Identification"],
    image: microscopeImage,
    primaryCta: { label: "Request a Quote", productName: "Metallurgical Microscope" },
    secondaryCta: { label: "View Product", href: "/products" }
  }
];

const HeroSection = () => {
  const { openQuoteModal } = useQuoteModal();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Autoplay
  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(nextSlide, 6000); // 6 seconds
    return () => clearInterval(timer);
  }, [isHovered, nextSlide]);

  return (
    <section 
      className="relative w-full overflow-hidden bg-background pt-24 md:pt-28 pb-12 md:pb-20 flex flex-col justify-center min-h-[90vh] lg:min-h-[85vh]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-roledescription="carousel"
    >
      {/* Background Image (Subtle, blurred atmospheric background) */}
      <div className="absolute inset-0 z-0 opacity-100 mix-blend-luminosity">
        <Image
          src={industrialLabHero}
          alt="Industrial Lab Background"
          fill
          className="object-cover object-center grayscale opacity-[0.08] blur-[4px]"
          priority
        />
        {/* Gradients to blend text and ensure legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 via-45% to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/20" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10 w-full flex-grow flex flex-col justify-center">
        <div className="relative min-h-[500px] lg:min-h-[500px] w-full flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentSlide}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full"
            >
              {/* Left Column: Text & CTAs */}
              <div className="max-w-2xl text-left order-1 flex flex-col justify-center pt-4 lg:pt-0">
                <motion.span 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="text-xs sm:text-sm font-bold tracking-widest uppercase text-hero-accent block mb-3 sm:mb-4 lg:mb-6"
                >
                  {slides[currentSlide].category}
                </motion.span>
                
                <motion.h1 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold tracking-tighter text-foreground leading-[1.1] mb-4 sm:mb-6 break-words min-w-0"
                >
                  {slides[currentSlide].title}
                </motion.h1>
                
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed mb-5 max-w-xl"
                >
                  {slides[currentSlide].description}
                </motion.p>
                
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.35 }}
                  className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-8 lg:mb-10 text-[11px] sm:text-xs font-bold tracking-widest text-muted-foreground uppercase"
                >
                  {slides[currentSlide].capabilities.map((cap, idx) => (
                    <div key={idx} className="flex items-center gap-4">
                      <span>{cap}</span>
                      {idx < slides[currentSlide].capabilities.length - 1 && (
                        <span className="w-1 h-1 rounded-full bg-border" />
                      )}
                    </div>
                  ))}
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="flex flex-col sm:flex-row gap-3 md:gap-4 w-full"
                >
                  <button
                    type="button"
                    onClick={() => openQuoteModal({ productName: slides[currentSlide].primaryCta.productName })}
                    className="w-full sm:w-auto px-6 py-3.5 sm:py-4 text-sm font-bold bg-hero-accent text-white min-h-[44px] flex items-center justify-center transition-colors hover:bg-hero-accent/90 shadow-lg shadow-hero-accent/20"
                  >
                    {slides[currentSlide].primaryCta.label}
                  </button>
                  <Link
                    href={slides[currentSlide].secondaryCta.href}
                    className="w-full sm:w-auto px-6 py-3.5 sm:py-4 text-sm font-bold border border-border min-h-[44px] flex items-center justify-center gap-2 transition-all hover:bg-muted group bg-background/50 backdrop-blur-sm"
                  >
                    {slides[currentSlide].secondaryCta.label}
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
              </div>

              {/* Right Column: Product Image */}
              <div className="order-2 flex items-center justify-center relative h-[300px] sm:h-[400px] lg:h-[550px] w-full">
                {/* Decorative background blob/glow for the product */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 bg-hero-accent/10 rounded-full blur-[80px] pointer-events-none" />
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="relative w-full h-full flex items-center justify-center"
                >
                  <Image
                    src={slides[currentSlide].image}
                    alt={slides[currentSlide].title}
                    className="object-contain drop-shadow-2xl w-full h-full p-2 lg:p-4 hover:scale-[1.02] transition-transform duration-700"
                    priority
                  />
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Controls */}
        <div className="mt-8 lg:mt-12 flex items-center justify-between lg:justify-start gap-4 sm:gap-8 relative z-20">
          <div className="flex gap-2">
            <button 
              onClick={prevSlide}
              className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full border border-border bg-background/50 backdrop-blur-sm hover:bg-muted transition-colors text-foreground focus:outline-none focus:ring-2 focus:ring-hero-accent"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button 
              onClick={nextSlide}
              className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full border border-border bg-background/50 backdrop-blur-sm hover:bg-muted transition-colors text-foreground focus:outline-none focus:ring-2 focus:ring-hero-accent"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`transition-all duration-300 rounded-full ${
                  currentSlide === index 
                    ? "w-6 sm:w-8 h-2 sm:h-2.5 bg-hero-accent" 
                    : "w-2 sm:w-2.5 h-2 sm:h-2.5 bg-border hover:bg-muted-foreground/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={currentSlide === index ? "true" : "false"}
              />
            ))}
          </div>
          
          <div className="hidden sm:flex text-sm font-medium text-muted-foreground ml-auto lg:ml-8 font-mono">
            {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
