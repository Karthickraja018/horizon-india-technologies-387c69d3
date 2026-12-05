import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import ConsultButton from "@/components/forms/ConsultButton";
import CTABand from "@/components/home/CTABand";
import JsonLd from "@/components/common/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { SERVICES } from "@/lib/services";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Services: Supply, Installation, Calibration & Maintenance",
  description:
    "Supply, installation, calibration, maintenance and spares for material testing equipment across Tamil Nadu, from Horizon India Technologies in Karur and Coimbatore.",
  path: "/services",
});

export default function ServicesPage() {
  const structured = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: SERVICES.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: s.title,
        description: s.summary,
        provider: { "@type": "Organization", name: SITE_NAME, url: absoluteUrl("/") },
        areaServed: "Tamil Nadu, India",
        url: absoluteUrl(`/services#${s.id}`),
      },
    })),
  };

  return (
    <>
      <JsonLd data={structured} />
      <PageHeader
        crumbs={[{ name: "Services" }]}
        path="/services"
        eyebrow="Services"
        title="Support from selection to calibration"
        lead="One team for choosing, installing, calibrating and maintaining your testing equipment."
      />

      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <nav aria-label="Services on this page" className="mb-10 md:mb-14">
          <ul className="flex flex-wrap gap-2">
            {SERVICES.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="inline-flex h-10 items-center rounded-md border border-border px-3.5 text-sm font-medium text-foreground hover:border-primary/40"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="divide-y divide-border border-y border-border">
          {SERVICES.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-28 grid gap-6 py-10 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-5">
                <p className="font-heading text-sm font-bold tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h2 id={`${s.id}-title`} className="mt-1 font-heading text-2xl font-bold text-primary">
                  {s.title}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{s.summary}</p>
              </div>
              <div className="md:col-span-7 flex flex-col gap-6">
                <ul className="grid gap-3 sm:grid-cols-2">
                  {s.covers.map((c) => (
                    <li key={c} className="flex items-start gap-2.5 text-[15px] text-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                      {c}
                    </li>
                  ))}
                </ul>
                <div>
                  {s.cta.href ? (
                    <Link
                      href={s.cta.href}
                      className="group inline-flex h-11 items-center gap-2 rounded-md border border-border px-4 text-sm font-semibold text-primary hover:border-primary/40"
                    >
                      {s.cta.label}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </Link>
                  ) : (
                    <ConsultButton className="group inline-flex h-11 items-center gap-2 rounded-md border border-border px-4 text-sm font-semibold text-primary hover:border-primary/40">
                      {s.cta.label}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </ConsultButton>
                  )}
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>

      <CTABand />
    </>
  );
}
