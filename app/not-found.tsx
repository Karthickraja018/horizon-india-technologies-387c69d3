import Link from "next/link";
import CatalogueSearch from "@/components/products/CatalogueSearch";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="max-w-xl">
        <p className="text-sm font-semibold text-accent">404</p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-primary md:text-4xl">This page could not be found</h1>
        <p className="mt-3 text-base text-muted-foreground">
          The product may have moved. Search the catalogue by product name or model number.
        </p>
        <CatalogueSearch id="notfound-search" className="mt-6" />
        <div className="mt-6 flex flex-wrap gap-4 text-[15px] font-semibold">
          <Link href="/products" className="text-accent hover:text-accent-hover hover:underline underline-offset-2">
            Browse the catalogue
          </Link>
          <Link href="/contact" className="text-accent hover:text-accent-hover hover:underline underline-offset-2">
            Contact us
          </Link>
        </div>
      </div>
    </div>
  );
}
