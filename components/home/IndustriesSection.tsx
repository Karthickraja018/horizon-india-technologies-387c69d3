import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ClipboardCheck, Flame, FlaskConical, GraduationCap, Microscope, Paintbrush, Cpu, type LucideIcon } from "lucide-react";
import type { IndustryShowcase } from "@/lib/industries";

const ICONS: Record<string, LucideIcon> = {
  "foundries-forging": Flame,
  "production-quality-control": ClipboardCheck,
  "testing-laboratories": FlaskConical,
  "education-research": GraduationCap,
  electronics: Cpu,
  "life-sciences": Microscope,
  "paint-coatings": Paintbrush,
};

/**
 * Industries, each showing the equipment used in it. Built from the products' own application
 * lists, so an industry only appears when the catalogue supports it. No numbers on purpose.
 */
export default function IndustriesSection({ industries }: { industries: IndustryShowcase[] }) {
  if (industries.length === 0) return null;
  return (
    <section aria-labelledby="industries-title" className="border-t border-border bg-surface py-14 md:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-[5fr_7fr] lg:items-end lg:gap-14">
          <h2 id="industries-title" className="font-heading text-3xl font-bold tracking-tight text-primary md:text-[2.5rem] md:leading-[1.05]">
            Equipment for your industry
          </h2>
          <p className="max-w-xl text-[15px] leading-relaxed text-muted-foreground md:text-base">
            Tell us where the machine will work and we will show you what suits it. Choose your industry to see the equipment.
          </p>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((i) => {
            const Icon = ICONS[i.slug] ?? Flame;
            return (
              <li key={i.slug}>
                <Link
                  href={`/products?view=all&industry=${i.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background p-5 transition-[border-color,box-shadow] duration-300 hover:border-primary/40 hover:shadow-card-hover sm:p-6"
                >
                  {/* a line along the top edge fills in on hover, like a gauge reaching its mark */}
                  <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100" />

                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-md bg-surface text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-primary transition-[transform,background-color,color,border-color] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground" aria-hidden>
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-xl font-bold leading-tight text-primary">{i.name}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{i.summary}</p>

                  {i.photos.length > 0 && (
                    <div className="mt-6 flex items-center gap-2 border-t border-border pt-5" aria-hidden>
                      {i.photos.map((p) => (
                        <span key={p.src} className="product-stage relative h-16 flex-1 overflow-hidden rounded-md sm:h-[72px]">
                          <Image src={p.src} alt="" fill sizes="120px" className="object-contain p-1.5 mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-110" />
                        </span>
                      ))}
                    </div>
                  )}
                  <span className="sr-only">Equipment for {i.name.toLowerCase()}: {i.photos.map((p) => p.name).join(", ")}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
