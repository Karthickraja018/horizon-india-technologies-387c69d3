import { createHash } from "crypto";
import { NextResponse, type NextRequest } from "next/server";
import { validateEnquiry, type EnquiryInput } from "@/lib/enquiry";
import { deliverLead } from "@/lib/leads";

/**
 * Receives every website enquiry, checks it, and hands it to lib/leads (email and/or Google
 * Sheet). Bots that skip the form, or fill the honeypot, never reach either.
 */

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

  const delivery = await deliverLead(data);
  if (!delivery.ok) {
    return NextResponse.json(
      { ok: false, error: "We couldn't send your enquiry right now. Please call or WhatsApp us." },
      { status: 502 },
    );
  }
  const reference = delivery.reference;

  const now = Date.now();
  keys.forEach((k) => done.set(k, { at: now, reference }));
  return NextResponse.json({ ok: true, reference }, { status: 201 });
}
