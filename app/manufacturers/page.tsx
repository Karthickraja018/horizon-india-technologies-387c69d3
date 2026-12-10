import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import JsonLd from "@/components/common/JsonLd";
import ManufacturerLogo from "@/components/common/ManufacturerLogo";
import ConsultButton from "@/components/forms/ConsultButton";
import { MANUFACTURERS } from "@/lib/manufacturers";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Manufacturers We Supply",
  description:
    "Testing and inspection equipment from FMI, TRUEMET, Medprime (CILIKA), FIE, KING, DEMEQ, DynaScan, Mahr and Caltech, supplied with installation and support from Karur and Coimbatore.",
  path: "/manufacturers",
});

export default async function ManufacturersPage() {
  const structured = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Manufacturers we supply",
    itemListElement: MANUFACTURERS.map((m, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: m.legalName || m.name,
      url: absoluteUrl(`/manufacturers/${m.slug}`),
    })),
  };

  return (
    <>
      <JsonLd data={structured} />
      <PageHeader
        crumbs={[{ name: "Manufacturers" }]}
        path="/manufacturers"
        eyebrow="Manufacturers"
        title="Equipment from the manufacturers you know"
        lead="We supply testing and inspection equipment from these manufacturers, and look after installation, calibration support and service in Tamil Nadu."
      />

      <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-6 md:py-14 lg:px-8">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MANUFACTURERS.map((m) => {
            return (
              <li key={m.slug} className="group relative flex flex-col rounded-lg border border-border bg-card p-5 transition-[border-color,box-shadow] hover:border-primary/35 hover:shadow-card-hover md:p-6">
                <div className="flex h-16 w-44 items-center justify-start">
                  <ManufacturerLogo manufacturer={m} decorative className="object-left" />
                </div>
                <h2 className="mt-4 font-heading text-lg font-bold text-primary">
                  <Link
                    href={`/manufacturers/${m.slug}`}
                    className="rounded-sm after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-lg focus-visible:after:ring-2 focus-visible:after:ring-ring"
                  >
                    {m.legalName || m.name}
                  </Link>
                </h2>
                {m.location && <p className="text-sm text-muted-foreground">{m.location}</p>}
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{m.description}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-accent" aria-hidden>
                  View equipment
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </li>
            );
          })}
        </ul>

        <div className="mt-12 flex flex-col gap-5 rounded-lg border border-border bg-surface p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-xl font-bold text-primary md:text-2xl">Looking for a different make?</h2>
            <p className="mt-2 text-[15px] text-muted-foreground">Tell us the machine and manufacturer you need. We will check availability and send a quotation.</p>
          </div>
          <ConsultButton type="quote" className="btn-primary h-11 shrink-0 px-5 text-sm">
            Ask about a manufacturer
          </ConsultButton>
        </div>
        <p className="mt-6 flex items-center gap-1.5 text-sm text-muted-foreground">
          <ExternalLink className="h-3.5 w-3.5" aria-hidden /> Manufacturer pages link to each company&rsquo;s own website for full product information.
        </p>
      </div>
    </>
  );
}
