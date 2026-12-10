import type { Metadata, Viewport } from "next";
import { Inter, Barlow_Semi_Condensed } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import Layout from "@/components/common/Layout";
import Analytics from "@/components/common/Analytics";
import JsonLd from "@/components/common/JsonLd";
import { getCategories } from "@/lib/api";
import { CONTACT, OFFICES, SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
// Headings: a semi-condensed grotesque with the feel of engraved machine nameplates.
// The CSS variable keeps its old name so every `font-heading` use follows without edits.
const manrope = Barlow_Semi_Condensed({ subsets: ["latin"], weight: ["500", "600", "700", "800"], display: "swap", variable: "--font-manrope" });

const DESCRIPTION =
  "Hardness testers, universal testing machines, impact testers, microscopes and profile projectors, with installation, calibration and service from Karur and Coimbatore, Tamil Nadu.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} | Material Testing Equipment, Tamil Nadu`, template: `%s | ${SITE_NAME}` },
  description: DESCRIPTION,
  icons: { icon: "/favicon.ico" },
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_IN", url: "/", title: SITE_NAME, description: DESCRIPTION },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

const address = (o: (typeof OFFICES)[number]) => ({
  "@type": "PostalAddress",
  streetAddress: o.street,
  addressLocality: o.locality,
  postalCode: o.postalCode,
  addressRegion: o.region,
  addressCountry: "IN",
});

/** Only facts the business already publishes on the site. */
const organization = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": absoluteUrl("/#organization"),
  name: SITE_NAME,
  url: absoluteUrl("/"),
  logo: absoluteUrl("/favicon.ico"),
  image: absoluteUrl("/favicon.ico"),
  description: DESCRIPTION,
  email: CONTACT.email,
  telephone: CONTACT.phoneE164,
  taxID: CONTACT.gstin,
  address: address(OFFICES[0]),
  location: OFFICES.map((o) => ({ "@type": "Place", name: o.name, address: address(o) })),
  areaServed: { "@type": "State", name: "Tamil Nadu" },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Navigation only: if the catalogue cannot be read, render the shell without the category menu
  // instead of failing every page. Pages handle their own data errors.
  const categories = await getCategories().catch((error) => {
    console.error(error);
    return [];
  });

  return (
    <html lang="en-IN" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-primary-foreground"
        >
          Skip to main content
        </a>
        <JsonLd data={organization} />
        <Analytics />
        <Providers>
          <Layout categories={categories}>{children}</Layout>
        </Providers>
      </body>
    </html>
  );
}
