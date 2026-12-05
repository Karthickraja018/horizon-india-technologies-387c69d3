import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Industry } from "@/lib/industries";

/** Industries taken from the products' own application lists, each linking to the matching equipment. */
export default function IndustriesSection({ industries }: { industries: (Industry & { count: number })[] }) {
  if (industries.length === 0) return null;
  return (
    <section aria-labelledby="industries-title" className="border-t border-border bg-surface py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 id="industries-title" className="font-heading text-2xl font-bold tracking-tight text-primary md:text-[2rem]">
            Equipment by industry
          </h2>
          <p className="mt-2 text-[15px] text-muted-foreground md:text-base">Based on the applications listed for each instrument.</p>
        </div>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((i) => (
            <li key={i.slug} className="bg-background">
              <Link href={`/products?view=all&industry=${i.slug}`} className="group flex h-full flex-col gap-1.5 p-5 hover:bg-surface/60 sm:p-6">
                <span className="flex items-baseline justify-between gap-4">
                  <span className="font-heading text-lg font-bold text-primary group-hover:underline underline-offset-2">{i.name}</span>
                  <span className="shrink-0 text-sm tabular-nums text-muted-foreground">{i.count} instruments</span>
                </span>
                <span className="text-[15px] text-muted-foreground">{i.summary}</span>
                <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-accent" aria-hidden>
                  View equipment <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
