import { ENQUIRY_TYPES, formatLeadMessage, type EnquiryInput } from "@/lib/enquiry";

/**
 * Delivers one enquiry. Two independent channels, either or both configured by environment
 * variables (see .env.example and docs/content-guide.md):
 *
 *  - Email through Resend (RESEND_API_KEY + LEADS_TO_EMAIL), as plain text, so visitor input can
 *    never be interpreted as HTML.
 *  - A Google Sheet row through an Apps Script web app (GOOGLE_SHEET_WEBHOOK_URL).
 *
 * The enquiry counts as received when at least one channel accepts it. If neither is configured
 * the lead is only logged (development) or refused (production), so a missing setting is never
 * mistaken for a delivered enquiry.
 */

export interface LeadRecord {
  reference: string;
  receivedAt: string;
  type: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  product: string;
  message: string;
}

export type Delivery = { ok: true; reference: string; channels: string[] } | { ok: false; reference: string; reason: "not-configured" | "failed" };

const TIMEOUT_MS = 9000;

/** "HIT-241210-K7QD": date plus four random characters, so it can be quoted on a phone call. */
export function makeReference(now = new Date()): string {
  const d = now.toISOString().slice(2, 10).replace(/-/g, "");
  const rand = Array.from(crypto.getRandomValues(new Uint8Array(4)), (b) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[b % 32]).join("");
  return `HIT-${d}-${rand}`;
}

export function toLeadRecord(d: EnquiryInput, reference: string, now = new Date()): LeadRecord {
  const product =
    d.items && d.items.length > 0
      ? d.items.map((i) => `${i.productName}${i.model ? ` (${i.model})` : ""} x ${i.quantity}`).join("; ")
      : [d.product?.name, d.product?.model && `(${d.product.model})`].filter(Boolean).join(" ");
  return {
    reference,
    receivedAt: now.toLocaleString("en-IN", { timeZone: "Asia/Kolkata", hour12: false }),
    type: ENQUIRY_TYPES[d.type],
    name: d.name,
    company: d.company || "",
    phone: d.phone,
    email: d.email,
    product,
    message: formatLeadMessage(d),
  };
}

async function post(url: string, init: RequestInit): Promise<Response> {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, { ...init, signal: ctl.signal, cache: "no-store" });
  } finally {
    clearTimeout(timer);
  }
}

async function sendEmail(lead: LeadRecord): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const to = (process.env.LEADS_TO_EMAIL || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (!key || to.length === 0) throw new Error("email not configured");

  const lines = [`Reference: ${lead.reference}`, `Received: ${lead.receivedAt} (IST)`, `Name: ${lead.name}`];
  if (lead.company) lines.push(`Company: ${lead.company}`);
  lines.push(`Phone: ${lead.phone}`, `Email: ${lead.email}`, "", lead.message);
  const text = lines.join("\n");

  const res = await post("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.LEADS_FROM_EMAIL || "Horizon Website <onboarding@resend.dev>",
      to,
      reply_to: lead.email,
      subject: `[${lead.reference}] ${lead.type}: ${lead.product || lead.name}`.slice(0, 200),
      text,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status} ${(await res.text().catch(() => "")).slice(0, 200)}`);
}

async function appendToSheet(lead: LeadRecord): Promise<void> {
  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!url) throw new Error("sheet not configured");
  const res = await post(url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" }, // Apps Script accepts this without a CORS preflight
    body: JSON.stringify({ secret: process.env.GOOGLE_SHEET_SECRET || "", ...lead }),
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`Sheet webhook ${res.status}`);
  const body = await res.json().catch(() => null);
  if (!body || body.ok !== true) throw new Error(`Sheet webhook refused: ${JSON.stringify(body)?.slice(0, 200)}`);
}

export async function deliverLead(d: EnquiryInput): Promise<Delivery> {
  const reference = makeReference();
  const lead = toLeadRecord(d, reference);

  const emailOn = Boolean(process.env.RESEND_API_KEY && process.env.LEADS_TO_EMAIL);
  const sheetOn = Boolean(process.env.GOOGLE_SHEET_WEBHOOK_URL);

  if (!emailOn && !sheetOn) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[leads] No delivery channel configured; development only, lead logged:\n", lead);
      return { ok: true, reference, channels: ["console"] };
    }
    console.error("[leads] No delivery channel configured (set RESEND_API_KEY + LEADS_TO_EMAIL and/or GOOGLE_SHEET_WEBHOOK_URL). Enquiry refused.");
    return { ok: false, reference, reason: "not-configured" };
  }

  const results = await Promise.allSettled([emailOn ? sendEmail(lead) : Promise.reject(new Error("off")), sheetOn ? appendToSheet(lead) : Promise.reject(new Error("off"))]);
  const channels: string[] = [];
  if (emailOn && results[0].status === "fulfilled") channels.push("email");
  if (sheetOn && results[1].status === "fulfilled") channels.push("sheet");
  if (emailOn && results[0].status === "rejected") console.error("[leads] email failed:", (results[0].reason as Error)?.message);
  if (sheetOn && results[1].status === "rejected") console.error("[leads] sheet failed:", (results[1].reason as Error)?.message);

  return channels.length > 0 ? { ok: true, reference, channels } : { ok: false, reference, reason: "failed" };
}
