import { describe, expect, it } from "vitest";
import { getProducts } from "@/lib/api";
import { withoutMakers } from "@/lib/unbranded";

const MAKERS = /\b(FMI|Fine Manufacturing|TRUEMET|Medprime|FIE|KING|dmq|DEMEQ|DynaScan|Mahr|Caltech)\b/i;

describe("manufacturer names", () => {
  it("are not mentioned by any product, model or accessory", async () => {
    const found: string[] = [];
    const walk = (value: unknown, where: string) => {
      if (typeof value === "string") {
        // Photo file names are addresses, not text on the page.
        if (!value.startsWith("/images/") && MAKERS.test(value)) found.push(`${where}: ${value}`);
      } else if (value && typeof value === "object") Object.values(value).forEach((v) => walk(v, where));
    };
    for (const p of await getProducts()) walk(p, p.name);
    expect(found).toEqual([]);
  });

  it("leaves ordinary words and product names alone", () => {
    for (const text of ["Fine focus 2 µm", "Fine grinding", "KingScope 100", "Used for making gauges"]) {
      expect(withoutMakers(text)).toBe(text);
    }
    expect(withoutMakers("Portable King Brinell hardness tester")).toBe("Portable Brinell hardness tester");
    expect(withoutMakers("IS 1754-2002 (Vickers, as listed by manufacturer)")).toBe("IS 1754-2002 (Vickers)");
  });
});
