import { createHash } from "crypto";
import { NextResponse, type NextRequest } from "next/server";
import { formatLeadMessage, validateEnquiry, type EnquiryInput } from "@/lib/enquiry";

/**
 * Receives every website enquiry, checks it, and writes it to the CMS `leads` collection
 * server-to-server. Posting from the server means the CMS does not need to allow the
 * website's origin in CORS, and bots that skip the form never reach the CMS.
 */

const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001").replace(/\/+$/, "");
/** Optional shared key; set the same LEADS_INGEST_KEY on the CMS to accept leads only from here. */
const INGEST_KEY = process.env.LEADS_INGEST_KEY;
const MIN_FILL_MS = 2500;

// Best-effort per-instance throttle. Serverless instances do not share it, so it only slows bursts.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 6;
const recent = new Map<string, number[]>();

function throttled(ip: string): boolean {
  const now = Date.now();
  const hits = (recent.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) recent.clear();
  return hits.length > MAX_PER_WINDOW;
}

// Duplicate suppression: the same submission id, or the same person sending the same text
// within a few minutes, is answered with the first result instead of storing a second lead.
// Per instance, like the throttle; the client also disables the button while sending.
const DEDUPE_MS = 15 * 60 * 1000;
const done = new Map<string, { at: number; reference?: string }>();

function remembered(keys: string[]): { reference?: string } | null {
  const now = Date.now();
  for (const [k, v] of Array.from(done.entries())) if (now - v.at > DEDUPE_MS) done.delete(k);
  for (const k of keys) {
    const hit = done.get(k);
    if (hit) return hit;
  }
  return null;
}

function fingerprint(d: EnquiryInput): string {
  const basis = [d.type, d.email, d.phone.replace(/\D/g, ""), d.message, d.product?.id, d.product?.model, JSON.stringify(d.items ?? []), JSON.stringify(d.calibration ?? {})].join("|");
  return "fp:" + createHash("sha256").update(basis).digest("hex");
}

/** Lead reference shown to the visitor, from the CMS record id ("HIT-000123"). */
function referenceFrom(json: any): string | undefined {
  const id = json?.doc?.id;
  return typeof id === "number" || (typeof id === "string" && /^\d+$/.test(id)) ? `HIT-${String(id).padStart(6, "0")}` : undefined;
}

export async function POST(req: NextRequest) {
  let body: Partial<EnquiryInput>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const { data, errors } = validateEnquiry(body);

  // Bots: answer as if accepted so they learn nothing, but store nothing.
  const tooFast = typeof data.startedAt === "number" && Date.now() - data.startedAt < MIN_FILL_MS;
  if (data.website || tooFast) {
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, error: "Please correct the highlighted fields.", errors }, { status: 422 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (throttled(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many enquiries from this connection. Please call or WhatsApp us instead." },
      { status: 429 },
    );
  }

  const keys = [fingerprint(data), ...(data.submissionId ? [`id:${data.submissionId}`] : [])];
  const previous = remembered(keys);
  if (previous) {
    return NextResponse.json({ ok: true, reference: previous.reference, duplicate: true }, { status: 200 });
  }

  const lead: Record<string, unknown> = {
    name: data.name,
    company: data.company || undefined,
    phone: data.phone,
    email: data.email,
    message: formatLeadMessage(data),
  };
  // The lead's single "Product interest" link: the product enquired about, or the first quote-list line.
  const productId = data.product?.id || data.items?.find((i) => i.productId)?.productId;
  if (productId) lead.product = Number(productId);

  let reference: string | undefined;
  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (INGEST_KEY) headers["x-leads-key"] = INGEST_KEY;

    let res = await fetch(`${API_URL}/api/leads`, { method: "POST", headers, body: JSON.stringify(lead), cache: "no-store" });
    // A stale product id should not lose the lead: retry without the relationship.
    if (!res.ok && lead.product !== undefined && res.status === 400) {
      delete lead.product;
      res = await fetch(`${API_URL}/api/leads`, { method: "POST", headers, body: JSON.stringify(lead), cache: "no-store" });
    }
    if (!res.ok) {
      console.error("Lead rejected by CMS", res.status, await res.text().catch(() => ""));
      return NextResponse.json(
        { ok: false, error: "We couldn't save your enquiry right now. Please call or WhatsApp us." },
        { status: 502 },
      );
    }
    reference = referenceFrom(await res.json().catch(() => null));
  } catch (error) {
    console.error("Lead forwarding failed", error);
    return NextResponse.json(
      { ok: false, error: "We couldn't reach our enquiry system. Please call or WhatsApp us." },
      { status: 502 },
    );
  }

  const now = Date.now();
  keys.forEach((k) => done.set(k, { at: now, reference }));
  return NextResponse.json({ ok: true, reference }, { status: 201 });
}
