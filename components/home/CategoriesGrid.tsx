"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import AnimatedSection from "@/components/common/AnimatedSection";
import type { Category } from "@/types";

// Import local product images for categories
import utmImage from "@/assets/products/electromechanical-utm.png";
import hardnessImage from "@/assets/products/rockwell-hardness-tester.png";
import microscopeImage from "@/assets/products/metallurgical-microscope.png";
import cmmImage from "@/assets/products/profile-projector.png";
import impactImage from "@/assets/products/charpy-impact-tester.png";
import sandImage from "@/assets/products/sand-strength-machine.png";
import ndtImage from "@/assets/products/ultrasonic-flaw-detector.png";
import cutterImage from "@/assets/products/abrasive-cutter.png";

const CATEGORY_IMAGE_MAP: Record<string, any> = {
  // Original slugs (keep them just in case)
  "hardness-testing": hardnessImage,
  "universal-testing-machines": utmImage,
  "impact-testing": impactImage,
  "microscopes": microscopeImage,
  "metrology": cmmImage,
  "projectors": cmmImage,
  "sand-testing": sandImage,
  "ndt-equipment": ndtImage,
  "cutting-tools": cutterImage,
  
  // Actual backend slugs from logs
  "hardness-testing-machines": hardnessImage,
  "impact-testing-machines": impactImage,
  "metallurgical-microscopes": microscopeImage,
  "measurement-metrology-equipments": cmmImage,
  "ndt-equipments": ndtImage,
  "sand-testing-equipments": sandImage,
};

const getSubcategory = (slug: string) => {
  if (slug.includes("testing") || slug === "civil-lab") return "MATERIAL TESTING";
  if (slug === "microscopes") return "MATERIAL ANALYSIS";
  if (slug === "metrology" || slug === "projectors") return "PRECISION METROLOGY";
  return "INDUSTRIAL EQUIPMENT";
};

interface CategoriesGridProps {
  categories?: Category[];
}

const CategoriesGrid = ({ categories = [] }: CategoriesGridProps) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -350 : 350,
        behavior: "smooth",
      });
    }
  };

  const totalProducts = categories.reduce((sum, c) => sum + c.productCount, 0);

  return (
    <section className="bg-background py-16 lg:py-24 border-y border-border overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <AnimatedSection>
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-widest uppercase text-hero-accent block mb-3">
                EXPLORE OUR RANGE
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Product Categories
              </h2>
              <p className="text-muted-foreground text-base md:text-lg">
                Precision testing and metrology equipment for every application.
              </p>
            </div>
            <div className="flex items-center gap-6">
              <Link
                href="/products"
                className="hidden md:inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-hero-accent transition-colors group"
              >
                Explore All Products 
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <div className="flex gap-2">
                <button
                  onClick={() => scroll("left")}
                  className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-muted hover:border-hero-accent hover:text-hero-accent transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-hero-accent"
                  aria-label="Scroll Left"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => scroll("right")}
                  className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-muted hover:border-hero-accent hover:text-hero-accent transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-hero-accent"
                  aria-label="Scroll Right"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <div className="relative">
            <div
              ref={scrollContainerRef}
              className="-mx-6 lg:-mx-12 px-6 lg:px-12 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-12 pt-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <div className="flex gap-6 min-w-max">
                {categories.map((cat) => {
                  const imageSrc = cat.image || CATEGORY_IMAGE_MAP[cat.slug] || '/placeholder.svg';

                  return (
                    <Link
                      key={cat.slug}
                      href={`/products/${cat.slug}`}
                      className="group bg-card border border-border rounded-xl w-[320px] sm:w-[350px] shrink-0 snap-start flex flex-col overflow-hidden hover:border-hero-accent/50 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                    >
                      {/* Product Image Area */}
                      <div className="aspect-[4/3] bg-muted/20 border-b border-border relative overflow-hidden flex items-center justify-center p-6">
                        <Image
                          src={imageSrc}
                          alt={cat.name}
                          fill
                          className="object-contain p-8 group-hover:scale-105 transition-transform duration-500 z-0 drop-shadow-md"
                          onError={(e) => {
                            // Fallback to placeholder if image is missing
                            (e.target as HTMLImageElement).src = '/placeholder.svg';
                          }}
                        />
                      </div>
                      
                      {/* Content Area */}
                      <div className="p-6 flex flex-col flex-1 bg-card">
                        <span className="text-[10px] sm:text-xs font-bold tracking-widest uppercase text-hero-accent block mb-2">
                          {getSubcategory(cat.slug)}
                        </span>
                        <h3 className="font-bold text-xl text-foreground mb-3 group-hover:text-hero-accent transition-colors">
                          {cat.name}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-6 flex-1">
                          {cat.description || `Explore our high-precision ${cat.name.toLowerCase()} for industrial QA.`}
                        </p>
                        
                        {/* Footer Area */}
                        <div className="flex items-center justify-between mt-auto pt-4 border-t border-border group-hover:border-hero-accent/20 transition-colors">
                          <span className="text-xs font-bold text-muted-foreground group-hover:text-foreground transition-colors uppercase tracking-wider">
                            {cat.productCount} PRODUCTS AVAILABLE
                          </span>
                          <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-hero-accent group-hover:translate-x-1 transition-all" />
                        </div>
                      </div>
                    </Link>
                  );
                })}

                {/* View All Card */}
                {categories.length > 0 && (
                  <Link
                    href="/products"
                    className="group bg-muted/5 border-2 border-dashed border-border rounded-xl w-[320px] sm:w-[350px] shrink-0 snap-start flex flex-col items-center justify-center text-center p-8 hover:bg-muted/10 hover:border-hero-accent/50 hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="w-16 h-16 rounded-full bg-background border border-border flex items-center justify-center mb-6 group-hover:border-hero-accent group-hover:text-hero-accent transition-colors shadow-sm">
                      <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                    </div>
                    <span className="text-xs font-bold tracking-widest uppercase text-hero-accent block mb-2">
                      Full Catalogue
                    </span>
                    <h3 className="font-bold text-xl text-foreground mb-3 group-hover:text-hero-accent transition-colors">
                      Explore All Products
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Discover our complete range of {totalProducts}+ models across {categories.length} precision equipment categories.
                    </p>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </AnimatedSection>
        
        <div className="mt-8 text-center md:hidden">
           <Link href="/products" className="inline-flex items-center justify-center gap-2 text-sm font-bold bg-hero-accent text-white px-8 py-4 w-full rounded hover:bg-hero-accent/90 transition-colors">
             Explore All Products <ArrowRight className="w-4 h-4" />
           </Link>
        </div>
      </div>
    </section>
  );
};

export default CategoriesGrid;
