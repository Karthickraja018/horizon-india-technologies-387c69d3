import Link from "next/link";
import { MANUFACTURERS } from "@/lib/manufacturers";
import { MapPin } from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import CTABand from "@/components/home/CTABand";
import { getCategories, getProducts } from "@/lib/api";
import { catalogueStats } from "@/lib/catalogue";
import { pageMetadata } from "@/lib/seo";
import { SERVICES } from "@/lib/services";
import { CONTACT, OFFICES } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Horizon India Technologies supplies, installs, calibrates and services material testing and inspection equipment from Karur and Coimbatore, Tamil Nadu.",
  path: "/about",
});

/**
 * Only verifiable facts. The previous founder quote, company timeline, client counts and
 * "accreditation" heading were removed pending owner confirmation (docs/website-audit.md).
 */
export default async function AboutPage() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);
  const stats = catalogueStats(products, categories);

  return (
    <>
      <PageHeader
        crumbs={[{ name: "About" }]}
        path="/about"
        eyebrow="About us"
        title="Testing equipment, installed and supported locally"
        lead="Horizon India Technologies supplies material testing and inspection equipment to manufacturers, testing laboratories and institutions, and supports it with installation, calibration and service."
      />

      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <section aria-labelledby="what-title" className="lg:col-span-7">
            <h2 id="what-title" className="font-heading text-2xl font-bold text-primary">
              What we do
            </h2>
            <ul className="mt-6 divide-y divide-border border-y border-border">
              {SERVICES.map((s) => (
                <li key={s.id} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
                  <h3 className="text-base font-semibold text-foreground">{s.title}</h3>
                  <p className="text-[15px] text-muted-foreground">{s.summary}</p>
                </li>
              ))}
            </ul>

            {stats.categories > 0 && (
              <>
                <h2 className="mt-12 font-heading text-2xl font-bold text-primary">The range</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                  {stats.categories} categories of equipment from {MANUFACTURERS.length} manufacturers, including{" "}
                  {MANUFACTURERS.slice(0, 4).map((m) => m.name).join(", ")} and more.{" "}
                  <Link href="/manufacturers" className="font-semibold text-accent hover:text-accent-hover hover:underline underline-offset-2">
                    See all manufacturers
                  </Link>
                  .
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {categories.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/products/${c.slug}`} className="inline-flex h-10 items-center rounded-md border border-border px-3.5 text-sm font-medium text-foreground hover:border-primary/40">
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>

          <aside className="lg:col-span-5 flex flex-col gap-6">
            <section aria-labelledby="offices-title" className="rounded-lg border border-border p-6">
              <h2 id="offices-title" className="font-heading text-lg font-bold text-primary">
                Offices
              </h2>
              <ul className="mt-4 flex flex-col gap-5">
                {OFFICES.map((o) => (
                  <li key={o.name} className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                    <address className="not-italic text-[15px] leading-relaxed text-muted-foreground">
                      <span className="block font-semibold text-foreground">{o.name}</span>
                      {o.street}, {o.locality} {o.postalCode}, {o.region}
                    </address>
                  </li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="business-title" className="rounded-lg border border-border p-6">
              <h2 id="business-title" className="font-heading text-lg font-bold text-primary">
                Business details
              </h2>
              <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-[15px]">
                <dt className="text-muted-foreground">Proprietor</dt>
                <dd className="font-medium text-foreground">{CONTACT.proprietor}</dd>
                <dt className="text-muted-foreground">GSTIN</dt>
                <dd className="font-medium text-foreground">{CONTACT.gstin}</dd>
                <dt className="text-muted-foreground">Phone</dt>
                <dd>
                  <a href={CONTACT.phoneHref} className="font-medium text-foreground underline underline-offset-2">
                    {CONTACT.phoneDisplay}
                  </a>
                </dd>
              </dl>
            </section>
          </aside>
        </div>
      </div>

      <CTABand />
    </>
  );
}
