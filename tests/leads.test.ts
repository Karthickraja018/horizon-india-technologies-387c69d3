import { afterEach, describe, expect, it, vi } from "vitest";
import { deliverLead, makeReference, toLeadRecord } from "@/lib/leads";
import type { EnquiryInput } from "@/lib/enquiry";

const enquiry: EnquiryInput = {
  type: "quote",
  name: "A Buyer",
  company: "Acme Forge",
  phone: "+91 98765 43210",
  email: "buyer@example.com",
  message: "<script>alert(1)</script> Need a price",
  product: { name: "Brinell Hardness Testing Machine", model: "TKB-3000" },
  sourcePage: "/products/x",
};

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("lead references and records", () => {
  it("makes a short reference like HIT-241210-K7QD", () => {
    expect(makeReference(new Date("2024-12-10T05:00:00Z"))).toMatch(/^HIT-241210-[A-Z2-9]{4}$/);
  });

  it("summarises a single product and a quote list", () => {
    expect(toLeadRecord(enquiry, "HIT-1").product).toBe("Brinell Hardness Testing Machine (TKB-3000)");
    const list = toLeadRecord({ ...enquiry, product: undefined, items: [{ productName: "A", model: "M1", quantity: 2 }, { productName: "B", quantity: 1 }] }, "HIT-2");
    expect(list.product).toBe("A (M1) x 2; B x 1");
    expect(list.type).toBe("Product quotation");
  });
});

describe("deliverLead", () => {
  it("accepts and logs in development when nothing is configured", async () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const r = await deliverLead(enquiry);
    expect(r.ok).toBe(true);
  });

  it("refuses in production when nothing is configured, so a missing setting is not read as delivered", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.spyOn(console, "error").mockImplementation(() => {});
    const r = await deliverLead(enquiry);
    expect(r).toMatchObject({ ok: false, reason: "not-configured" });
  });

  it("succeeds when the sheet accepts it, even if email is not configured", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("GOOGLE_SHEET_WEBHOOK_URL", "https://script.google.com/macros/s/x/exec");
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const r = await deliverLead(enquiry);
    expect(r).toMatchObject({ ok: true, channels: ["sheet"] });
    const sent = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(sent.name).toBe("A Buyer");
    expect(sent.reference).toBe((r as { reference: string }).reference);
  });

  it("succeeds when only one of two channels fails", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("LEADS_TO_EMAIL", "owner@example.com");
    vi.stubEnv("GOOGLE_SHEET_WEBHOOK_URL", "https://script.google.com/macros/s/x/exec");
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) =>
        url.includes("resend.com") ? new Response("nope", { status: 500 }) : new Response(JSON.stringify({ ok: true }), { status: 200 }),
      ),
    );
    expect(await deliverLead(enquiry)).toMatchObject({ ok: true, channels: ["sheet"] });
  });

  it("fails when every configured channel fails", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("GOOGLE_SHEET_WEBHOOK_URL", "https://script.google.com/macros/s/x/exec");
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network down")));
    expect(await deliverLead(enquiry)).toMatchObject({ ok: false, reason: "failed" });
  });

  it("sends email as plain text with reply-to set to the visitor", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("LEADS_TO_EMAIL", "owner@example.com, second@example.com");
    const fetchMock = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    await deliverLead(enquiry);
    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body.to).toEqual(["owner@example.com", "second@example.com"]);
    expect(body.reply_to).toBe("buyer@example.com");
    expect(body.html).toBeUndefined();
    expect(body.text).toContain("<script>alert(1)</script>"); // plain text: shown, never run
  });
});
