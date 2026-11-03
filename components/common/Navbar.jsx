"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X, ChevronRight } from "lucide-react";

import BrandLogo from "@/components/common/BrandLogo";
import { categories as fallbackCategories } from "@/constants/data";
import { useQuoteModal } from "@/providers/QuoteModalContext";

export default function Navbar({ categories = fallbackCategories }) {
  const pathname = usePathname();
  const { openQuoteModal } = useQuoteModal();
  const shouldReduceMotion = useReducedMotion();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const productsCloseTimeoutRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setProductsOpen(false);
    setMobileProductsOpen(false);
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (productsCloseTimeoutRef.current) window.clearTimeout(productsCloseTimeoutRef.current);
    };
  }, []);

  const openProducts = () => {
    if (productsCloseTimeoutRef.current) window.clearTimeout(productsCloseTimeoutRef.current);
    setProductsOpen(true);
  };

  const closeProductsSoon = () => {
    if (productsCloseTimeoutRef.current) window.clearTimeout(productsCloseTimeoutRef.current);
    productsCloseTimeoutRef.current = window.setTimeout(() => setProductsOpen(false), 120);
  };

  const navItems = useMemo(
    () => [
      { href: "/", label: "Home" },
      { href: "/products", label: "Products", isDropdown: true },
      { href: "/services/calibration-services-chennai", label: "Calibration" },
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
    ],
    [],
  );

  const isActive = (path) => {
    if (path === "/products") return pathname?.startsWith("/products");
    return pathname === path;
  };

  return (
    <header
      className={[
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-slate-200/90 shadow-sm py-3"
          : "bg-white/90 backdrop-blur-sm border-slate-200/60 py-4",
      ].join(" ")}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Left: Logo */}
          <div className="flex items-center flex-shrink-0">
            <Link href="/" className="inline-flex items-center select-none">
              <BrandLogo size="lg" />
            </Link>
          </div>

          {/* Center: Nav Links */}
          <div className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-700">
            {navItems.map((item) => {
              if (!item.isDropdown) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={[
                      "transition-colors text-[15px] leading-none py-1 relative",
                      isActive(item.href)
                        ? "text-hero-accent font-bold"
                        : "hover:text-hero-accent text-slate-700",
                    ].join(" ")}
                  >
                    {item.label}
                    {isActive(item.href) && (
                      <span className="absolute left-0 -bottom-1.5 w-full h-0.5 bg-hero-accent rounded-full" />
                    )}
                  </Link>
                );
              }

              return (
                <div
                  key={item.href}
                  className="relative flex items-center"
                  onMouseEnter={openProducts}
                  onMouseLeave={closeProductsSoon}
                >
                  <Link
                    href="/products"
                    className={[
                      "transition-colors flex items-center gap-1.5 text-[15px] leading-none py-1 relative",
                      isActive("/products")
                        ? "text-hero-accent font-bold"
                        : "hover:text-hero-accent text-slate-700",
                    ].join(" ")}
                  >
                    Products
                    <ChevronDown
                      className={[
                        "w-4 h-4 transition-transform duration-200",
                        productsOpen ? "rotate-180 text-hero-accent" : "text-slate-400",
                      ].join(" ")}
                    />
                    {isActive("/products") && (
                      <span className="absolute left-0 -bottom-1.5 w-full h-0.5 bg-hero-accent rounded-full" />
                    )}
                  </Link>

                  {/* Dropdown Menu */}
                  <div
                    className={[
                      "absolute left-1/2 top-full mt-3 -translate-x-1/2 w-72",
                      "bg-white border border-slate-200/90 rounded-2xl",
                      "shadow-[0_18px_45px_rgba(15,23,42,0.14)]",
                      "py-2 z-50 overflow-hidden",
                      "transition-all duration-200",
                      productsOpen
                        ? "opacity-100 visible translate-y-0"
                        : "opacity-0 invisible -translate-y-2 pointer-events-none",
                    ].join(" ")}
                    onMouseEnter={openProducts}
                    onMouseLeave={closeProductsSoon}
                  >
                    {categories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/products/${cat.slug}`}
                        className="block px-5 py-2.5 text-slate-700 hover:text-hero-accent hover:bg-slate-50 transition-colors duration-150 text-sm font-medium"
                      >
                        {cat.name}
                      </Link>
                    ))}
                    <div className="border-t border-slate-100 mt-1 pt-1">
                      <Link
                        href="/products"
                        className="block px-5 py-2.5 text-hero-accent font-semibold text-sm hover:bg-slate-50 transition-colors"
                      >
                        View All Products →
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="hidden md:inline-flex items-center justify-center bg-hero-accent hover:bg-hero-accent/90 text-white px-5 py-2.5 rounded-lg text-[15px] font-semibold transition-all shadow-sm hover:shadow active:scale-95"
            >
              Get Quote
            </button>

            <button
              type="button"
              className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-lg bg-slate-100 text-slate-800 hover:bg-slate-200 transition-colors"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden pointer-events-auto"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={shouldReduceMotion ? undefined : { x: "100%" }}
              animate={shouldReduceMotion ? undefined : { x: 0 }}
              exit={shouldReduceMotion ? undefined : { x: "100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 w-[85%] max-w-[360px] bg-white border-l border-slate-200 z-50 md:hidden flex flex-col shadow-2xl pointer-events-auto"
            >
              <div className="flex items-center justify-between p-4 border-b border-slate-200 h-16">
                <span className="font-bold text-slate-900 text-lg">Menu</span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="h-9 w-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 hover:bg-slate-200"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-4 px-4 flex flex-col gap-1">
                {navItems.map((item) => {
                  if (item.isDropdown) {
                    return (
                      <div key={item.href} className="border-b border-slate-100 pb-2 mb-1">
                        <button
                          onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                          className="flex items-center justify-between w-full p-3 font-semibold text-left rounded-lg text-slate-900 hover:bg-slate-50 transition-colors"
                        >
                          <span className={isActive("/products") ? "text-hero-accent font-bold" : ""}>
                            Products
                          </span>
                          <ChevronDown
                            className={`w-5 h-5 transition-transform duration-200 ${
                              mobileProductsOpen ? "rotate-180 text-hero-accent" : ""
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {mobileProductsOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="pl-3 pt-1 pb-1 space-y-1">
                                {categories.map((cat) => (
                                  <Link
                                    key={cat.slug}
                                    href={`/products/${cat.slug}`}
                                    className="block p-2.5 rounded-lg text-sm text-slate-600 hover:text-hero-accent hover:bg-slate-50 font-medium"
                                  >
                                    {cat.name}
                                  </Link>
                                ))}
                                <div className="pt-2 border-t border-slate-100">
                                  <Link
                                    href="/products"
                                    className="flex items-center justify-between p-2.5 rounded-lg text-sm font-bold text-hero-accent hover:bg-hero-accent/10"
                                  >
                                    View All Products
                                    <ChevronRight className="w-4 h-4" />
                                  </Link>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={[
                        "p-3 rounded-lg font-semibold border-b border-slate-100",
                        isActive(item.href)
                          ? "text-hero-accent bg-hero-accent/5 font-bold"
                          : "text-slate-900 hover:bg-slate-50",
                      ].join(" ")}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              <div className="p-4 border-t border-slate-200 bg-slate-50">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openQuoteModal();
                  }}
                  className="w-full bg-hero-accent text-white font-semibold py-3 rounded-lg text-center"
                >
                  Get Quote
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
