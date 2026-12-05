/**
 * Company facts and the canonical site URL, in one place.
 * Only details the business already publishes (address, phone, GSTIN) belong here.
 */

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  // Vercel sets this to the production domain (e.g. horizon-india-technologies.vercel.app).
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel.replace(/\/+$/, "")}`;
  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();
export const SITE_NAME = "Horizon India Technologies";

export const absoluteUrl = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export const CONTACT = {
  phoneDisplay: "+91 97514 58300",
  phoneHref: "tel:+919751458300",
  phoneE164: "+91-97514-58300",
  whatsappNumber: "919751458300",
  email: "horizonindiatechnologies@gmail.com",
  gstin: "33BTYPS8489P1Z2",
  proprietor: "T V Shankar",
} as const;

export const OFFICES = [
  {
    name: "Karur (Head Office)",
    street: "3/126, Mettu Street, Mettumahadhanapuram, Mahadhanapuram North",
    locality: "Karur",
    postalCode: "639105",
    region: "Tamil Nadu",
  },
  {
    name: "Coimbatore",
    street: "182, Nanjappa Nagar, 5th Street West, Singanallur",
    locality: "Coimbatore",
    postalCode: "641005",
    region: "Tamil Nadu",
  },
] as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
