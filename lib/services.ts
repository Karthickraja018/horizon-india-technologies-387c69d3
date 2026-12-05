/**
 * Services offered, as described on the existing site, without unverified claims
 * (accreditation, response times, "authorised dealer"). Shared by the home page and /services.
 */
export interface Service {
  id: string;
  title: string;
  summary: string;
  covers: string[];
  cta: { label: string; href?: string; enquiry?: "quote" | "consultation" };
}

export const SERVICES: Service[] = [
  {
    id: "supply",
    title: "Equipment supply",
    summary: "Hardness testers, universal testing machines, impact testers, microscopes and profile projectors, specified for your test standard and samples.",
    covers: [
      "Model selection against your test standard, sample size and volume",
      "Quotation with standard and optional accessories listed",
      "Delivery to your plant or laboratory",
    ],
    cta: { label: "Browse the catalogue", href: "/products" },
  },
  {
    id: "installation",
    title: "Installation & training",
    summary: "Commissioning of new equipment at your facility, with operator training and product demonstrations.",
    covers: ["Installation and commissioning", "Operator training on test procedure and care", "Demonstration before purchase, on request"],
    cta: { label: "Ask about a demo", href: "/contact?type=consultation" },
  },
  {
    id: "calibration",
    title: "Calibration",
    summary: "Calibration of hardness testers, UTMs, impact testers and measuring instruments, with reports for your quality records.",
    covers: ["Scope confirmed in writing before work starts", "At your site or ours, depending on the equipment", "Calibration report for each instrument"],
    cta: { label: "Request calibration", href: "/services/calibration-services-chennai" },
  },
  {
    id: "maintenance",
    title: "Maintenance & repair",
    summary: "Annual maintenance contracts and breakdown service for testing equipment across Tamil Nadu.",
    covers: ["Annual maintenance contracts (AMC)", "Breakdown diagnosis and repair", "Preventive maintenance visits"],
    cta: { label: "Request service", href: "/contact?type=service" },
  },
  {
    id: "spares",
    title: "Spares & consumables",
    summary: "Indenters, anvils, test blocks, specimen holders and other spares for the equipment we supply.",
    covers: ["Spares for supplied equipment", "Accessories listed on each product page", "Consumables for routine testing"],
    cta: { label: "Ask for a spare", href: "/contact?type=service" },
  },
  {
    id: "lab-setup",
    title: "Laboratory setup",
    summary: "Equipment selection and layout for a new or expanding testing laboratory.",
    covers: ["Equipment list against the tests you need to run", "Layout and utility requirements", "Phased supply and commissioning"],
    cta: { label: "Plan your lab", enquiry: "consultation" },
  },
];
