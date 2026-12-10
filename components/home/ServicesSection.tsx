import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/services";

export default function ServicesSection() {
  return (
    <section aria-labelledby="services-title" className="border-t border-border bg-background py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 id="services-title" className="font-heading text-3xl font-bold tracking-tight text-primary md:text-[2.5rem] md:leading-[1.05]">
              Support after the sale
            </h2>
            <p className="mt-2 text-[15px] text-muted-foreground md:text-base">
              From choosing a model to keeping it calibrated, one team handles the equipment through its working life.
            </p>
          </div>
          <Link href="/services" className="group inline-flex items-center gap-1.5 self-start rounded-sm text-sm font-semibold text-accent hover:text-accent-hover md:self-auto">
            All services <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>
        <ul className="mt-8 grid gap-x-10 gap-y-8 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <li key={s.id}>
              <h3 className="font-heading text-lg font-bold text-primary">
                <Link
                  href={s.id === "calibration" ? "/services/calibration-services-chennai" : `/services#${s.id}`}
                  className="hover:underline underline-offset-2"
                >
                  {s.title}
                </Link>
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{s.summary}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
