/**
 * One enquiry shape for every form on the site (quote, calibration, service, consultation).
 * Validation runs in the browser for instant feedback and again in /api/enquiry before the
 * lead is written to the CMS `leads` collection.
 */

export const ENQUIRY_TYPES = {
  quote: "Product quotation",
  calibration: "Calibration request",
  service: "Service / repair",
  consultation: "Consultation",
  general: "General enquiry",
} as const;

export type EnquiryType = keyof typeof ENQUIRY_TYPES;

export interface EnquiryProduct {
  /** CMS product id, linked to the lead's "Product interest" field. */
  id?: string;
  name?: string;
  model?: string;
  category?: string;
}

/** One line of a multi-product quotation request (the quote list). */
export interface QuoteItem {
  /** CMS product id. */
  productId?: string;
  productName: string;
  model?: string;
  quantity: number;
  /** Optional accessories the visitor ticked for this line. */
  accessories?: string[];
}

export const MAX_QUOTE_ITEMS = 25;

export interface CalibrationDetails {
  equipment: string;
  make?: string;
  serialNumber?: string;
  quantity?: string;
  location: string;
  preferredDate?: string;
  onSite?: boolean;
}

export interface EnquiryInput {
  type: EnquiryType;
  name: string;
  company?: string;
  phone: string;
  email: string;
  message?: string;
  industry?: string;
  quantity?: string;
  wantsDemo?: boolean;
  product?: EnquiryProduct;
  /** Quote list lines, for a multi-product quotation. */
  items?: QuoteItem[];
  calibration?: CalibrationDetails;
  /** Path the visitor sent the enquiry from. */
  sourcePage?: string;
  /** Honeypot: real visitors never see or fill it. */
  website?: string;
  /** Epoch ms when the form was shown; very fast submissions are treated as bots. */
  startedAt?: number;
  /** Random id per form submission attempt, so a double-click or retry is stored once. */
  submissionId?: string;
}

export type FieldErrors = Partial<Record<string, string>>;

const LIMITS = { name: 100, company: 150, phone: 30, email: 254, message: 3000, short: 200 };

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

/** 8 to 15 digits once spaces, dashes, brackets and a leading + are removed. */
export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[\s\-().]/g, "").replace(/^\+/, "");
  return /^\d{8,15}$/.test(digits);
}

export function validateEnquiry(raw: Partial<EnquiryInput>): { data: EnquiryInput; errors: FieldErrors } {
  const type: EnquiryType = raw.type && raw.type in ENQUIRY_TYPES ? raw.type : "general";
  const data: EnquiryInput = {
    type,
    name: clean(raw.name, LIMITS.name),
    company: clean(raw.company, LIMITS.company),
    phone: clean(raw.phone, LIMITS.phone),
    email: clean(raw.email, LIMITS.email).toLowerCase(),
    message: clean(raw.message, LIMITS.message),
    industry: clean(raw.industry, LIMITS.short),
    quantity: clean(raw.quantity, 20),
    wantsDemo: Boolean(raw.wantsDemo),
    sourcePage: clean(raw.sourcePage, LIMITS.short),
    website: clean(raw.website, LIMITS.short),
    startedAt: typeof raw.startedAt === "number" ? raw.startedAt : undefined,
    submissionId: /^[A-Za-z0-9-]{8,64}$/.test(String(raw.submissionId ?? "")) ? String(raw.submissionId) : undefined,
  };
  if (Array.isArray(raw.items)) {
    data.items = raw.items
      .slice(0, MAX_QUOTE_ITEMS)
      .map((i) => ({
        productId: /^\d+$/.test(String(i?.productId ?? "")) ? String(i.productId) : undefined,
        productName: clean(i?.productName, LIMITS.short),
        model: clean(i?.model, LIMITS.short),
        quantity: Math.min(Math.max(Math.round(Number(i?.quantity) || 1), 1), 999),
        accessories: Array.isArray(i?.accessories)
          ? i.accessories.slice(0, 20).map((a) => clean(a, LIMITS.short)).filter(Boolean)
          : [],
      }))
      .filter((i) => i.productName);
  }
  if (raw.product) {
    data.product = {
      id: /^\d+$/.test(String(raw.product.id ?? "")) ? String(raw.product.id) : undefined,
      name: clean(raw.product.name, LIMITS.short),
      model: clean(raw.product.model, LIMITS.short),
      category: clean(raw.product.category, LIMITS.short),
    };
  }
  if (raw.calibration) {
    data.calibration = {
      equipment: clean(raw.calibration.equipment, LIMITS.short),
      make: clean(raw.calibration.make, LIMITS.short),
      serialNumber: clean(raw.calibration.serialNumber, LIMITS.short),
      quantity: clean(raw.calibration.quantity, 20),
      location: clean(raw.calibration.location, LIMITS.short),
      preferredDate: clean(raw.calibration.preferredDate, 20),
      onSite: Boolean(raw.calibration.onSite),
    };
  }

  const errors: FieldErrors = {};
  if (data.name.length < 2) errors.name = "Enter your name.";
  if (!isValidPhone(data.phone)) errors.phone = "Enter a phone number with 8 to 15 digits.";
  if (!isValidEmail(data.email)) errors.email = "Enter a valid e-mail address, e.g. name@company.com.";
  if (type === "calibration") {
    if (!data.calibration?.equipment) errors["calibration.equipment"] = "Tell us which equipment needs calibration.";
    if (!data.calibration?.location) errors["calibration.location"] = "Enter the city or site where the equipment is.";
  }
  if (Array.isArray(raw.items) && (data.items?.length ?? 0) === 0) {
    errors.items = "Your quote list is empty.";
  }
  if ((type === "general" || type === "consultation" || type === "service") && (data.message || "").length < 10) {
    errors.message = "Describe your requirement in a sentence or two.";
  }
  return { data, errors };
}

/** Plain-text body stored in the lead's "message" field (the CMS has no separate fields for these). */
export function formatLeadMessage(d: EnquiryInput): string {
  const lines: string[] = [`Enquiry type: ${ENQUIRY_TYPES[d.type]}`];
  if (d.product?.name || d.product?.model) {
    lines.push(`Product: ${[d.product.name, d.product.model && `(model ${d.product.model})`].filter(Boolean).join(" ")}`);
  }
  if (d.product?.category) lines.push(`Category: ${d.product.category}`);
  if (d.items && d.items.length > 0) {
    lines.push(`Quote list (${d.items.length} ${d.items.length === 1 ? "line" : "lines"}):`);
    d.items.forEach((item, n) => {
      lines.push(`${n + 1}. ${item.productName}${item.model ? ` (model ${item.model})` : ""} x ${item.quantity}`);
      if (item.accessories && item.accessories.length > 0) lines.push(`   Accessories: ${item.accessories.join(", ")}`);
    });
  }
  if (d.calibration) {
    const c = d.calibration;
    lines.push(`Equipment: ${c.equipment}`);
    if (c.make) lines.push(`Make / model: ${c.make}`);
    if (c.serialNumber) lines.push(`Serial no.: ${c.serialNumber}`);
    if (c.quantity) lines.push(`Quantity: ${c.quantity}`);
    lines.push(`Location: ${c.location}`);
    if (c.preferredDate) lines.push(`Preferred date: ${c.preferredDate}`);
    lines.push(`On-site calibration: ${c.onSite ? "Yes" : "No preference"}`);
  }
  if (d.industry) lines.push(`Industry / application: ${d.industry}`);
  if (d.quantity) lines.push(`Quantity: ${d.quantity}`);
  if (d.wantsDemo) lines.push("Requested a product demo");
  if (d.sourcePage) lines.push(`Sent from: ${d.sourcePage}`);
  if (d.submissionId) lines.push(`Submission id: ${d.submissionId}`);
  if (d.message) lines.push("", d.message);
  return lines.join("\n");
}
