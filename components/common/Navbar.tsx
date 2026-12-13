"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight, ClipboardList, Menu, Phone, X } from "lucide-react";
import BrandLogo from "@/components/common/BrandLogo";
import { useQuoteModal } from "@/providers/QuoteModalContext";
import { useQuoteBasket } from "@/providers/QuoteBasketContext";
import { CONTACT } from "@/lib/site";
import type { Category } from "@/types";
import { cn, toSlug } from "@/lib/utils";

/** Keep in sync with sticky offsets (`top-[72px]`, `scroll-mt-*`) used by page sub-navigation. */
export const HEADER_HEIGHT = 72;

const LINKS: { href: string; label: string; wideOnly?: boolean }[] = [
  { href: "/services", label: "Services" },
  { href: "/services/calibration-services-chennai", label: "Calibration", wideOnly: true },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** Everything reachable from the phone menu, in reading order (Calibration is hidden from the desktop bar on narrow screens). */
const MOBILE_LINKS = [...LINKS.map(({ href, label }) => ({ href, label })), { href: "/faq", label: "FAQ" }];

/** The pages of one group in the product menus. */
const pagesOf = (c: Category) => (c.subCategories || []).map((s) => ({ name: s.name, href: `/products/${c.slug}/${toSlug(s.name)}` }));

/** A group in the desktop menu: its name, then its pages. */
function MenuGroup({ category }: { category: Category }) {
  return (
    <div>
      <Link href={`/products/${category.slug}`} className="block rounded-md px-3 py-1.5 text-[15px] font-semibold text-foreground hover:bg-surface">
        {category.name}
      </Link>
      <ul>
        {pagesOf(category).map((page) => (
          <li key={page.href}>
            <Link href={page.href} className="block rounded-md px-3 py-1.5 text-sm text-foreground hover:bg-surface hover:text-primary">
              {page.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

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
      "relative inline-flex whitespace-nowrap h-10 items-center rounded-md px-3 text-[15px] font-medium transition-colors after:absolute after:inset-x-3 after:-bottom-[15px] after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:after:scale-x-100",
      active ? "text-foreground after:scale-x-100" : "text-copy hover:text-foreground",
    );

  return (
    <header className={cn("sticky top-0 z-50 h-[72px] border-b bg-background transition-shadow duration-300", scrolled ? "border-transparent shadow-[0_10px_28px_-18px_hsl(var(--foreground)_/_0.45)]" : "border-border")}>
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
                  className="absolute left-0 top-[calc(100%+15px)] max-h-[calc(100dvh-112px)] w-[36rem] overflow-y-auto rounded-b-lg border border-t-0 border-border bg-background p-3 shadow-[0_16px_32px_-12px_hsl(var(--foreground)_/_0.18)]"
                >
                  {/* The largest group has its own column; the others share the second. */}
                  <div className="grid grid-cols-2 gap-x-3">
                    {categories[0] && <MenuGroup category={categories[0]} />}
                    <div className="flex flex-col gap-3">
                      {categories.slice(1).map((c) => (
                        <MenuGroup key={c.slug} category={c} />
                      ))}
                    </div>
                  </div>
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

        <div className="flex items-center gap-1.5 sm:gap-2">
          <a href={CONTACT.phoneHref} className="hidden h-10 items-center gap-2 whitespace-nowrap rounded-md px-3 xl:inline-flex text-[15px] font-semibold text-foreground hover:bg-surface">
            <Phone className="h-4 w-4 text-muted-foreground" aria-hidden />
            {CONTACT.phoneDisplay}
          </a>
          <Link
            href="/quote"
            aria-current={pathname === "/quote" ? "page" : undefined}
            className="relative inline-flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-md px-2.5 text-[15px] font-semibold text-foreground hover:bg-surface md:h-10"
          >
            <ClipboardList className="h-5 w-5 text-muted-foreground" aria-hidden />
            <span className="sr-only whitespace-nowrap md:not-sr-only">Quote list</span>
            {lines.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-accent px-1.5 text-xs font-bold tabular-nums text-white md:static">
                {lines.length}
                <span className="sr-only"> {lines.length === 1 ? "product" : "products"}</span>
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => openQuoteModal()}
            className="hidden h-10 items-center whitespace-nowrap rounded-md bg-primary px-4 sm:inline-flex text-[15px] font-semibold text-primary-foreground hover:bg-accent-hover"
          >
            Request a quote
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-surface lg:hidden"
          >
            <span className="relative block h-5 w-5" aria-hidden>
              <Menu className={cn("absolute inset-0 h-5 w-5 transition-[opacity,transform] duration-200", menuOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100")} />
              <X className={cn("absolute inset-0 h-5 w-5 transition-[opacity,transform] duration-200", menuOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0")} />
            </span>
          </button>
        </div>
      </div>

      {/* Phone and tablet menu: a panel under the header that fades and slides in. */}
      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        className={cn(
          "absolute inset-x-0 top-full flex h-[calc(100dvh-72px)] flex-col border-t border-border bg-background shadow-[0_24px_40px_-24px_hsl(var(--foreground)_/_0.35)] transition-[opacity,transform,visibility] duration-300 ease-out md:h-auto md:max-h-[calc(100dvh-112px)] lg:hidden",
          menuOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
        )}
      >
        <nav aria-label="Main" className="mx-auto w-full max-w-[1320px] flex-1 overflow-y-auto overscroll-contain px-4 pb-4 pt-5 sm:px-6">
          <p className="px-1 pb-2 text-sm font-semibold text-muted-foreground">Equipment</p>
          <ul className="border-b border-border pb-3">
            {categories.map((c) => (
              <li key={c.slug} className="border-b border-border/70">
                <details className="group">
                  <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-3 px-1 text-[17px] text-foreground [&::-webkit-details-marker]:hidden">
                    {c.name}
                    <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden />
                  </summary>
                  <ul className="pb-2 pl-3">
                    {[...pagesOf(c), { name: `All ${c.name}`, href: `/products/${c.slug}` }].map((page) => (
                      <li key={page.href}>
                        <Link href={page.href} className="flex min-h-[44px] items-center justify-between gap-3 px-1 text-base text-foreground">
                          {page.name}
                          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            ))}
            <li>
              <Link href="/products?view=all" className="flex min-h-[52px] items-center px-1 text-[17px] font-semibold text-accent">
                Search all equipment
              </Link>
            </li>
          </ul>

          <ul className="mt-2 grid grid-cols-2 gap-x-6">
            {MOBILE_LINKS.map((l) => (
              <li key={l.href} className="border-b border-border/70 [&:nth-last-child(-n+2)]:border-b-0">
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={cn("flex min-h-[52px] items-center justify-between px-1 text-[17px]", isActive(l.href) ? "font-semibold text-primary" : "font-medium text-foreground")}
                >
                  {l.label}
                  {isActive(l.href) && <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mobile-safe-bottom grid shrink-0 grid-cols-2 gap-3 border-t border-border bg-background px-4 pt-3 sm:px-6">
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
          <a href={CONTACT.phoneHref} className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-border text-base font-semibold text-foreground">
            <Phone className="h-4 w-4 text-muted-foreground" aria-hidden />
            <span className="sm:hidden">Call us</span>
            <span className="hidden sm:inline">{CONTACT.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
