import { describe, expect, it } from "vitest";
import { builtInVariantRows, canonicalBrand, canonicalSpec, keySpecs, mergeSpecs, normaliseSpecRows } from "@/lib/specs";
import { formatLeadMessage, isValidPhone, validateEnquiry } from "@/lib/enquiry";
import { matchesQuery, type CatalogueItem } from "@/lib/catalogue";
import { INDUSTRIES, inIndustry } from "@/lib/industries";

describe("spec canonicalisation", () => {
  it("merges case and synonym variants onto one id", () => {
    expect(canonicalSpec("Throat Depth").id).toBe("throat-depth");
    expect(canonicalSpec("Depth of Throat").id).toBe("throat-depth");
    expect(canonicalSpec("Maximum Test Height").id).toBe(canonicalSpec("maximum test height").id);
    expect(canonicalSpec("Optical Magnification")).toEqual(canonicalSpec("Optical magnification"));
  });

  it("keeps acronyms and model codes in labels", () => {
    expect(canonicalSpec("XY Table").label).toBe("XY table");
    expect(canonicalSpec("PV 600EM Accuracy").label).toBe("PV 600EM accuracy");
  });

  it("maps Supply to power only when the value is electrical", () => {
    expect(canonicalSpec("Supply", "440 V, 3-phase AC, 50 Hz").id).toBe("power-supply");
    expect(canonicalSpec("Supply", "Standard or optional, depending on selection").id).toBe("supply");
  });

  it("does not treat Use as Applications", () => {
    expect(canonicalSpec("Use").id).not.toBe(canonicalSpec("Application").id);
  });

  it("drops empty rows and later duplicates, never changes values", () => {
    const rows = normaliseSpecRows([
      { label: "Throat depth", value: "150 mm" },
      { label: "Depth of Throat", value: "200 mm" },
      { label: "Accuracy", value: "" },
    ]);
    expect(rows).toEqual([{ id: "throat-depth", label: "Throat depth", value: "150 mm" }]);
  });
});

describe("model overrides", () => {
  const family = normaliseSpecRows([
    { label: "Throat depth", value: "150 mm" },
    { label: "Power", value: "220 V" },
    { label: "Models", value: "A, B" },
  ]);
  const model = normaliseSpecRows([
    { label: "Throat Depth", value: "250 mm" },
    { label: "Model", value: "B" },
  ]);

  it("lets a model row replace the family row with the same canonical id", () => {
    const merged = mergeSpecs(model, family, { modelName: "B", hasModelSelector: true });
    expect(merged.find((r) => r.id === "throat-depth")?.value).toBe("250 mm");
    expect(merged.filter((r) => r.id === "throat-depth")).toHaveLength(1);
    expect(merged.find((r) => r.id === "power-supply")?.value).toBe("220 V");
  });

  it("removes rows that repeat the model name or the model list", () => {
    const merged = mergeSpecs(model, family, { modelName: "B", hasModelSelector: true });
    expect(merged.some((r) => r.id === "model" || r.id === "models")).toBe(false);
  });

  it("only promotes built-in load fields that hold a measured, non-duplicate value", () => {
    expect(builtInVariantRows({ majorLoads: "Pendulum impact" }, [])).toEqual([]);
    expect(builtInVariantRows({ majorLoads: "3000 kgf" }, [{ id: "maximum-test-load", label: "x", value: "3000 kgf" }])).toEqual([]);
    expect(builtInVariantRows({ majorLoads: "187.5, 250 kgf" }, [])).toEqual([{ id: "test-loads", label: "Test loads", value: "187.5, 250 kgf" }]);
  });

  it("summarises short quantitative specs first", () => {
    const rows = normaliseSpecRows([
      { label: "Display", value: "LCD" },
      { label: "Capacity", value: "100 kN" },
      { label: "Accuracy", value: "±1%" },
    ]);
    expect(keySpecs(rows, 2).map((r) => r.id)).toEqual(["capacity", "accuracy"]);
  });

  it("normalises brand spellings for display", () => {
    expect(canonicalBrand("Fine Manufacturing Industries")).toBe("FMI");
    expect(canonicalBrand("Medprime")).toBe("Medprime");
  });
});

describe("enquiry validation", () => {
  const base = { type: "quote" as const, name: "Asha", phone: "+91 97514 58300", email: "asha@example.com" };

  it("accepts a minimal quotation", () => {
    expect(validateEnquiry(base).errors).toEqual({});
  });

  it("rejects bad phone and e-mail", () => {
    const { errors } = validateEnquiry({ ...base, phone: "123", email: "not-an-email" });
    expect(errors.phone).toBeTruthy();
    expect(errors.email).toBeTruthy();
    expect(isValidPhone("(0422) 255-1234")).toBe(true);
  });

  it("requires equipment and location for calibration", () => {
    const { errors } = validateEnquiry({ ...base, type: "calibration", calibration: { equipment: "", location: "" } });
    expect(errors["calibration.equipment"]).toBeTruthy();
    expect(errors["calibration.location"]).toBeTruthy();
  });

  it("only keeps numeric product ids for the CMS relationship", () => {
    expect(validateEnquiry({ ...base, product: { id: "42" } }).data.product?.id).toBe("42");
    expect(validateEnquiry({ ...base, product: { id: "42; drop" } }).data.product?.id).toBeUndefined();
  });

  it("puts product, model and source page in the lead message", () => {
    const { data } = validateEnquiry({ ...base, product: { name: "Brinell Tester", model: "TKB-3000" }, sourcePage: "/products/x" });
    const msg = formatLeadMessage(data);
    expect(msg).toContain("Product: Brinell Tester (model TKB-3000)");
    expect(msg).toContain("Sent from: /products/x");
    expect(msg).toContain("Enquiry type: Product quotation");
  });
});

describe("catalogue search", () => {
  const item: CatalogueItem = {
    id: "1",
    name: "Brinell Hardness Testing Machine",
    slug: "brinell",
    href: "/products/hardness-testing/brinell",
    categorySlug: "hardness-testing",
    categoryName: "Hardness Testing",
    subCategory: "Brinell Hardness Testers",
    brand: "FMI",
    models: ["TKB-3000"],
    keySpecs: [],
    standards: ["ASTM E10", "IS 2281"],
    applications: ["Foundries", "Forging units"],
    isAccessory: false,
    isFeatured: true,
  };

  it.each(["brinell", "TKB3000", "tkb-3000", "fmi", "astm e10", "foundries", "hardness brinell"])("matches %s", (q) => {
    expect(matchesQuery(item, q)).toBe(true);
  });

  it("requires every term", () => {
    expect(matchesQuery(item, "brinell vickers")).toBe(false);
  });

  it("assigns industries from applications only", () => {
    const foundry = INDUSTRIES.find((i) => i.slug === "foundries-forging")!;
    const electronics = INDUSTRIES.find((i) => i.slug === "electronics")!;
    expect(inIndustry(item, foundry)).toBe(true);
    expect(inIndustry(item, electronics)).toBe(false);
    expect(inIndustry({ ...item, isAccessory: true }, foundry)).toBe(false);
  });
});
