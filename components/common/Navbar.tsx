"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ClipboardList, Menu, Phone, X } from "lucide-react";
import BrandLogo from "@/components/common/BrandLogo";
import { useQuoteModal } from "@/providers/QuoteModalContext";
import { useQuoteBasket } from "@/providers/QuoteBasketContext";
import { CONTACT } from "@/lib/site";
import { cn } from "@/lib/utils";
import type { Category } from "@/types";

/** Keep in sync with sticky offsets (`top-[72px]`, `scroll-mt-*`) used by page sub-navigation. */
export const HEADER_HEIGHT = 72;

const LINKS: { href: string; label: string; wideOnly?: boolean }[] = [
  { href: "/manufacturers", label: "Manufacturers" },
  { href: "/services", label: "Services" },
  { href: "/services/calibration-services-chennai", label: "Calibration", wideOnly: true },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar({ categories = [] }: { categories?: Category[] }) {
  const pathname = usePathname() || "/";
  const { openQuoteModal } = useQuoteModal();
  const { lines } = useQuoteBasket();
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const productsRef = useRef<HTMLDivElement>(null);
  const productsButton = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number>();

  useEffect(() => {
    setMenuOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  // Escape closes either menu; a click outside closes the products menu.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (productsOpen) {
        setProductsOpen(false);
        productsButton.current?.focus();
      }
      setMenuOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (productsRef.current && !productsRef.current.contains(e.target as Node)) setProductsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [productsOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  const productsActive = pathname.startsWith("/products");

  const hoverOpen = () => {
    window.clearTimeout(closeTimer.current);
    setProductsOpen(true);
  };
  const hoverClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setProductsOpen(false), 150);
  };

  const linkClass = (active: boolean) =>
    cn(
      "relative inline-flex h-10 items-center rounded-md px-3 text-[15px] font-medium transition-colors after:absolute after:inset-x-3 after:-bottom-[15px] after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:after:scale-x-100",
      active ? "text-primary after:scale-x-100" : "text-foreground/80 hover:text-primary",
    );

  return (
    <header className={cn("sticky top-0 z-50 h-[72px] border-b bg-background transition-shadow duration-300", scrolled ? "border-transparent shadow-[0_10px_28px_-18px_rgba(12,25,43,0.45)]" : "border-border")}>
      <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Horizon India Technologies, home" className="flex shrink-0 items-center rounded-sm">
          <BrandLogo size="lg" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            <li>
              <div ref={productsRef} className="relative" onMouseEnter={hoverOpen} onMouseLeave={hoverClose}>
                <button
                  ref={productsButton}
                  type="button"
                  aria-expanded={productsOpen}
                  aria-controls="products-menu"
                  onClick={() => setProductsOpen((o) => !o)}
                  className={cn(linkClass(productsActive), "gap-1")}
                >
                  Products
                  <ChevronDown className={cn("h-4 w-4 transition-transform", productsOpen && "rotate-180")} aria-hidden />
                </button>
                <div
                  id="products-menu"
                  hidden={!productsOpen}
                  className="absolute left-0 top-[calc(100%+15px)] w-[34rem] rounded-b-lg border border-t-0 border-border bg-background p-3 shadow-[0_16px_32px_-12px_rgba(12,25,43,0.18)]"
                >
                  <ul className="grid grid-cols-2 gap-1">
                    {categories.map((c) => (
                      <li key={c.slug}>
                        <Link
                          href={`/products/${c.slug}`}
                          className="flex flex-col rounded-md px-3 py-2.5 hover:bg-surface"
                        >
                          <span className="text-[15px] font-semibold text-foreground">{c.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-2 flex items-center justify-between border-t border-border px-3 pt-3">
                    <Link href="/products" className="text-sm font-semibold text-accent hover:text-accent-hover hover:underline underline-offset-2">
                      Browse all categories
                    </Link>
                    <Link href="/products?view=all" className="text-sm font-semibold text-accent hover:text-accent-hover hover:underline underline-offset-2">
                      Search all equipment
                    </Link>
                  </div>
                </div>
              </div>
            </li>
            {LINKS.map((l) => (
              <li key={l.href} className={l.wideOnly ? "hidden xl:block" : undefined}>
                <Link href={l.href} aria-current={isActive(l.href) ? "page" : undefined} className={linkClass(isActive(l.href) && !(l.href === "/services" && pathname.startsWith("/services/calibration")))}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={CONTACT.phoneHref} className="hidden xl:inline-flex h-10 items-center gap-2 rounded-md px-3 text-[15px] font-semibold text-primary hover:bg-surface">
            <Phone className="h-4 w-4 text-accent" aria-hidden />
            {CONTACT.phoneDisplay}
          </a>
          <Link
            href="/quote"
            aria-current={pathname === "/quote" ? "page" : undefined}
            className="relative inline-flex h-10 items-center gap-2 rounded-md px-2.5 text-[15px] font-semibold text-primary hover:bg-surface"
          >
            <ClipboardList className="h-5 w-5 text-accent" aria-hidden />
            <span className="sr-only md:not-sr-only">Quote list</span>
            {lines.length > 0 && (
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-accent px-1.5 text-xs font-bold tabular-nums text-white">
                {lines.length}
                <span className="sr-only"> {lines.length === 1 ? "product" : "products"}</span>
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => openQuoteModal()}
            className="hidden sm:inline-flex h-10 items-center rounded-md bg-primary px-4 text-[15px] font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Request a quote
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-primary hover:bg-surface lg:hidden"
          >
            {menuOpen ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
          </button>
        </div>
      </div>

      {/* Mobile and tablet menu */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="fixed inset-x-0 bottom-0 top-[72px] z-50 overflow-y-auto border-t border-border bg-background lg:hidden"
      >
        <nav aria-label="Main" className="mx-auto max-w-[1320px] px-4 sm:px-6 py-4">
          <p className="px-2 pb-2 text-sm font-semibold text-muted-foreground">Products</p>
          <ul className="grid gap-0.5 sm:grid-cols-2 border-b border-border pb-4">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/products/${c.slug}`} className="flex min-h-[48px] items-center rounded-md px-2 text-base text-foreground hover:bg-surface">
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/products?view=all" className="flex min-h-[48px] items-center rounded-md px-2 text-base font-semibold text-accent hover:bg-surface">
                Search all equipment
              </Link>
            </li>
          </ul>
          <ul className="pt-2">
            {[{ href: "/", label: "Home" }, ...LINKS, { href: "/faq", label: "FAQ" }].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={cn(
                    "flex min-h-[48px] items-center rounded-md px-2 text-base font-medium hover:bg-surface",
                    isActive(l.href) ? "text-primary" : "text-foreground",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid gap-3 border-t border-border pt-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openQuoteModal();
              }}
              className="inline-flex h-12 items-center justify-center rounded-md bg-primary text-base font-semibold text-primary-foreground"
            >
              Request a quote
            </button>
            <a href={CONTACT.phoneHref} className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-border text-base font-semibold text-primary">
              <Phone className="h-4 w-4" aria-hidden /> {CONTACT.phoneDisplay}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
