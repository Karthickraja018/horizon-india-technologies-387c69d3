import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import Layout from "@/components/common/Layout";
import Analytics from "@/components/common/Analytics";
import { getCategories } from "@/lib/api";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.horizonindiatechnologies.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Horizon India Technologies | Industrial Testing Equipment",
  description:
    "Industrial testing equipment supplier in Tamil Nadu with sales, service, and NABL-accredited calibration support. Serving automotive, aerospace, foundry, and manufacturing industries.",
  keywords:
    "industrial testing equipment, material testing, metrology, calibration, Tamil Nadu, Chennai, Karur, Coimbatore, NABL",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    siteName: "Horizon India Technologies",
    title: "Horizon India Technologies | Industrial Testing Equipment",
    description:
      "Industrial testing equipment supplier in Tamil Nadu with sales, service, and NABL-accredited calibration support.",
    url: SITE_URL,
  },
};

const organizationStructuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Horizon India Technologies",
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.ico`,
  description:
    "NABL-accredited supplier of material testing, metrology, and quality control equipment across Tamil Nadu and South India.",
  email: "horizonindiatechnologies@gmail.com",
  telephone: "+91-97514-58300",
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "3/126, Mettu Street, Mettumahadhanapuram, Mahadhanapuram North",
      addressLocality: "Karur",
      postalCode: "639105",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "182, Nanjappa Nagar, 5th Street West, Singanallur",
      addressLocality: "Coimbatore",
      postalCode: "641005",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
  ],
  sameAs: [],
};

const localBusinessStructuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Horizon India Technologies",
  image: `${SITE_URL}/favicon.ico`,
  url: SITE_URL,
  telephone: "+91-97514-58300",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "3/126, Mettu Street, Mettumahadhanapuram, Mahadhanapuram North",
    addressLocality: "Karur",
    postalCode: "639105",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const categories = await getCategories();

  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationStructuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessStructuredData) }}
        />
        <Analytics />
        <Providers>
          <Layout categories={categories.length > 0 ? categories : undefined}>{children}</Layout>
        </Providers>
      </body>
    </html>
  );
}
