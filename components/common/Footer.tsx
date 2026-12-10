import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import BrandLogo from "@/components/common/BrandLogo";
import { CONTACT, OFFICES, SITE_NAME } from "@/lib/site";
import type { Category } from "@/types";

function Column({
  title,
  links,
  wide,
}: {
  title: string;
  links: { href: string; label: string }[];
  wide?: boolean;
}) {
  return (
    <nav aria-label={title}>
      <h2 className="text-sm font-semibold text-foreground">{title}</h2>
      <ul
        className={wide ? "mt-2 flex flex-wrap gap-x-5 sm:block sm:columns-2 sm:gap-x-8" : "mt-2 flex flex-wrap gap-x-5 sm:flex-col"}
      >
        {links.map((l) => (
          <li key={l.href + l.label} className="break-inside-avoid">
            <Link
              href={l.href}
              className="inline-flex min-h-[32px] items-center text-sm text-muted-foreground underline-offset-2 hover:text-primary hover:underline"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** A short footer: who we are, how to reach us, and the main places to go. Detail lives on the pages. */
export default function Footer({
  categories = [],
}: {
  categories?: Category[];
}) {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 md:py-10 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-[1.2fr_2fr_0.8fr]">
          <div className="col-span-2 flex flex-col gap-2 lg:col-span-1">
            <Link
              href="/"
              aria-label={`${SITE_NAME}, home`}
              className="self-start rounded-sm"
            >
              <BrandLogo size="md" />
            </Link>
            <ul className="flex flex-col gap-1 text-sm">
              <li>
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex min-h-[32px] items-center gap-2 font-semibold text-primary underline-offset-2 hover:underline"
                >
                  <Phone className="h-4 w-4 text-accent" aria-hidden />{" "}
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex min-h-[32px] items-center gap-2 break-all text-muted-foreground underline-offset-2 hover:text-primary hover:underline"
                >
                  <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden />{" "}
                  {CONTACT.email}
                </a>
              </li>
              <li className="inline-flex min-h-[32px] items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden />{" "}
                {OFFICES.map((o) => o.locality).join(" and ")}, Tamil Nadu
              </li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <Column
              wide
              title="Equipment"
              links={[
                ...categories.map((c) => ({
                  href: `/products/${c.slug}`,
                  label: c.name,
                })),
                { href: "/products?view=all", label: "All equipment" },
              ]}
            />
          </div>
          <Column
            title="Company"
            links={[
              { href: "/manufacturers", label: "Manufacturers" },
              { href: "/services", label: "Services" },
              { href: "/about", label: "About us" },
              { href: "/contact", label: "Contact" },
            ]}
          />
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-1 px-4 py-4 text-[13px] text-muted-foreground sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. GSTIN {CONTACT.gstin}
          </p>
          <p className="flex gap-4">
            <Link
              href="/faq"
              className="inline-flex min-h-[32px] items-center underline-offset-2 hover:text-primary hover:underline"
            >
              FAQ
            </Link>
            <Link
              href="/privacy"
              className="inline-flex min-h-[32px] items-center underline-offset-2 hover:text-primary hover:underline"
            >
              Privacy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
