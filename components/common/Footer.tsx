import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import BrandLogo from "@/components/common/BrandLogo";
import { CONTACT, OFFICES, SITE_NAME } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import { MANUFACTURERS } from "@/lib/manufacturers";
import type { Category } from "@/types";

function Column({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-sm font-semibold text-foreground">{title}</h2>
      <ul className="mt-3 flex flex-col">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link href={l.href} className="inline-flex min-h-[36px] items-center text-[15px] text-muted-foreground hover:text-primary hover:underline underline-offset-2">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer({ categories = [] }: { categories?: Category[] }) {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-5">
            <Link href="/" aria-label={`${SITE_NAME}, home`} className="self-start rounded-sm">
              <BrandLogo size="md" />
            </Link>
            <p className="max-w-sm text-[15px] leading-relaxed text-muted-foreground">
              Supply, installation, calibration and service of material testing and inspection equipment in Tamil Nadu.
            </p>
            <ul className="flex flex-col gap-2 text-[15px]">
              <li>
                <a href={CONTACT.phoneHref} className="inline-flex items-center gap-2.5 font-semibold text-primary hover:underline underline-offset-2">
                  <Phone className="h-4 w-4 text-accent" aria-hidden /> {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2.5 break-all text-muted-foreground hover:text-primary hover:underline underline-offset-2">
                  <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden /> {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>

          <Column
            title="Equipment"
            links={[
              ...categories.map((c) => ({ href: `/products/${c.slug}`, label: c.name })),
              { href: "/products?view=all", label: "All equipment" },
            ]}
          />
          <Column
            title="Manufacturers"
            links={[
              ...MANUFACTURERS.map((m) => ({ href: `/manufacturers/${m.slug}`, label: m.legalName ? `${m.name} (${m.legalName})` : m.name })),
              { href: "/manufacturers", label: "All manufacturers" },
            ]}
          />
          <Column
            title="Services"
            links={[
              ...SERVICES.map((s) => ({
                href: s.id === "calibration" ? "/services/calibration-services-chennai" : `/services#${s.id}`,
                label: s.title,
              })),
            ]}
          />
          <div className="flex flex-col gap-8">
            <Column
              title="Company"
              links={[
                { href: "/about", label: "About us" },
                { href: "/contact", label: "Contact" },
                { href: "/faq", label: "FAQ" },
                { href: "/privacy", label: "Privacy" },
              ]}
            />
            <section aria-labelledby="footer-offices">
              <h2 id="footer-offices" className="text-sm font-semibold text-foreground">
                Offices
              </h2>
              <ul className="mt-3 flex flex-col gap-3">
                {OFFICES.map((o) => (
                  <li key={o.name}>
                    <address className="not-italic text-sm leading-relaxed text-muted-foreground">
                      <span className="block font-semibold text-foreground">{o.name}</span>
                      {o.street}, {o.locality} {o.postalCode}
                    </address>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-4 sm:px-6 lg:px-8 py-5 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}
          </p>
          <p>
            GSTIN {CONTACT.gstin} · Proprietor {CONTACT.proprietor}
          </p>
        </div>
      </div>
    </footer>
  );
}
