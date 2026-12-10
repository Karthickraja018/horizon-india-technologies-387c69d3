import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ManufacturerLogo from "@/components/common/ManufacturerLogo";
import { MANUFACTURERS } from "@/lib/manufacturers";

/** Logo wall of the manufacturers we supply. Static, no marquee: every logo is a plain link. */
export default function ManufacturerStrip() {
  return (
    <section aria-labelledby="makers-title" className="border-b border-border bg-background py-12 md:py-16">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 id="makers-title" className="font-heading text-3xl font-bold tracking-tight text-primary md:text-[2.5rem] md:leading-[1.05]">
              Manufacturers we supply
            </h2>
            <p className="mt-2 text-[15px] text-muted-foreground md:text-base">
              One local contact for equipment from {MANUFACTURERS.length} manufacturers, with installation and after-sales support.
            </p>
          </div>
          <Link href="/manufacturers" className="group inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-accent hover:text-accent-hover">
            All manufacturers
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>

        <ul className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-4">
          {MANUFACTURERS.map((m) => (
            <li key={m.slug} className="w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.667rem)] lg:w-[calc(20%-0.8rem)]">
              <Link
                href={`/manufacturers/${m.slug}`}
                className="group flex h-full min-h-[132px] flex-col items-center justify-center gap-3 rounded-lg border border-border bg-background p-5 text-center transition-[border-color,box-shadow] hover:border-primary/35 hover:shadow-card-hover"
              >
                <span className="flex h-14 items-center justify-center">
                  <ManufacturerLogo manufacturer={m} decorative className="max-h-14 max-w-[9rem] opacity-75 grayscale transition-[filter,opacity] duration-300 group-hover:opacity-100 group-hover:grayscale-0" />
                </span>
                <span className="text-sm font-medium text-muted-foreground">{m.legalName || m.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
