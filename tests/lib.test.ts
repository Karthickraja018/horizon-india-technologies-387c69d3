import { describe, expect, it } from "vitest";
import {
  builtInVariantRows,
  canonicalBrand,
  canonicalSpec,
  familyKeySpecs,
  isMisalignedRow,
  isPlaceholderValue,
  keySpecs,
  markVariation,
  mergeSpecs,
  normaliseSpecRows,
  unconfirmedLabels,
} from "@/lib/specs";
import { isAccessoryListing, tally } from "@/lib/counts";
import { MANUFACTURERS, manufacturerForBrand } from "@/lib/manufacturers";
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
    manufacturerSlug: "fmi",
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

describe("catalogue counts", () => {
  it("counts accessory items apart from instrument models, and a family without models as one model", () => {
    const t = tally([
      { isAccessory: false, variantCount: 5 },
      { isAccessory: false, variantCount: 0 },
      { isAccessory: true, variantCount: 9 },
      { isAccessory: true, variantCount: 0 },
    ]);
    expect(t).toEqual({ listings: 4, instruments: 2, models: 6, accessoryListings: 2, accessoryItems: 9 });
  });

  it("recognises accessory listings by name or type", () => {
    expect(isAccessoryListing("UTM Extensometers", "Accessories")).toBe(true);
    expect(isAccessoryListing("Microscope Eyepieces", "Microscope Accessories")).toBe(true);
    expect(isAccessoryListing("Vickers Hardness Tester", "Vickers Hardness Testers")).toBe(false);
  });
});

describe("placeholder values", () => {
  it("drops values that only defer the figure, keeps informative ones", () => {
    expect(isPlaceholderValue("Confirm selected model")).toBe(true);
    expect(isPlaceholderValue("Model-dependent")).toBe(true);
    expect(isPlaceholderValue("As per customer requirement")).toBe(true);
    expect(isPlaceholderValue("Charpy / Izod, model-dependent")).toBe(false);
    expect(isPlaceholderValue("300 J")).toBe(false);
    const rows = [
      { label: "Capacity", value: "Confirm model" },
      { label: "Display", value: "Analogue" },
    ];
    expect(normaliseSpecRows(rows).map((r) => r.id)).toEqual(["display"]);
    expect(unconfirmedLabels(rows)).toEqual(["Capacity"]);
  });
});

describe("family summaries on cards", () => {
  const family = normaliseSpecRows([
    { label: "Maximum Test Load", value: "5–100 kN (model dependent)" },
    { label: "Load Accuracy", value: "±1% of indicated load" },
  ]);
  const model = (load: string, res: string) =>
    mergeSpecs(normaliseSpecRows([{ label: "Maximum Test Load", value: load }, { label: "Load Resolution", value: res }]), family);

  it("shows the family range, not the first model's capacity", () => {
    const specs = familyKeySpecs(family, [model("5 kN", "0.25 N"), model("10 kN", "0.5 N"), model("100 kN", "5 N")]);
    const load = specs.find((s) => s.id === "maximum-test-load");
    expect(load).toMatchObject({ value: "5–100 kN", scope: "range" });
    expect(specs.find((s) => s.id === "load-accuracy")).toMatchObject({ value: "±1% of indicated load", scope: "shared" });
  });

  it("computes a min–max range from model values when the family has no summary row", () => {
    const specs = familyKeySpecs([], [model("5 kN", "0.25 N"), model("50 kN", "2.5 N")]);
    expect(specs.find((s) => s.id === "load-resolution")).toMatchObject({ value: "0.25–2.5 N", scope: "range" });
  });

  it("leaves out a spec that cannot be stated for the whole family", () => {
    const a = normaliseSpecRows([{ label: "Magnification", value: "10X, 20X, 50X" }]);
    const b = normaliseSpecRows([{ label: "Magnification", value: "10X std; 20X optional" }]);
    expect(familyKeySpecs([], [a, b]).find((s) => s.id === "magnification")).toBeUndefined();
  });

  it("marks model-specific and shared rows", () => {
    const [a, b] = markVariation([model("5 kN", "0.25 N"), model("10 kN", "0.5 N")]);
    expect(a.find((r) => r.id === "maximum-test-load")?.varies).toBe(true);
    expect(b.find((r) => r.id === "load-accuracy")?.varies).toBe(false);
  });
});

describe("quote list enquiries", () => {
  const base = { type: "quote" as const, name: "Asha", phone: "+91 97514 58300", email: "asha@example.com" };

  it("validates, clamps and formats quote list lines", () => {
    const { data, errors } = validateEnquiry({
      ...base,
      items: [
        { productId: "53", productName: "AC Servo UTM", model: "F-50", quantity: 2, accessories: ["Extensometer"] },
        { productId: "x", productName: "Vickers Tester", quantity: 5000 },
      ],
    });
    expect(errors).toEqual({});
    expect(data.items?.[1]).toMatchObject({ productId: undefined, quantity: 999 });
    const msg = formatLeadMessage(data);
    expect(msg).toContain("1. AC Servo UTM (model F-50) x 2");
    expect(msg).toContain("Accessories: Extensometer");
  });

  it("rejects an empty quote list", () => {
    expect(validateEnquiry({ ...base, items: [] }).errors.items).toBeTruthy();
  });

  it("keeps only well-formed submission ids", () => {
    expect(validateEnquiry({ ...base, submissionId: "0b6f3c1e-2a4d-4f8e-9c1a-1234567890ab" }).data.submissionId).toBeTruthy();
    expect(validateEnquiry({ ...base, submissionId: "<script>" }).data.submissionId).toBeUndefined();
  });
});

describe("misaligned spec rows", () => {
  it("drops rows whose label is a quantity or the model code with a word value", () => {
    expect(isMisalignedRow("70–90 mm", "Sample thickness")).toBe(true);
    expect(isMisalignedRow("1.25 mm/turn", "Approx. weight")).toBe(true);
    expect(isMisalignedRow("SET-20", "Sample width", ["SET-20"])).toBe(true);
    expect(isMisalignedRow("Model", "FEQ-25", ["FEQ-25"])).toBe(false);
    expect(isMisalignedRow("0.5X Working Distance", "165 mm")).toBe(false);
    expect(isMisalignedRow("Sample width", "70–90 mm", ["SET-20"])).toBe(false);
  });

  it("shows one figure once in a summary", () => {
    const rows = normaliseSpecRows([
      { label: "Capacity", value: "300 J" },
      { label: "Charpy capacity", value: "300 J" },
      { label: "Display", value: "Analogue" },
    ]);
    expect(keySpecs(rows, 3).map((r) => r.id)).toEqual(["capacity", "display"]);
  });
});

describe("manufacturers", () => {
  it.each([
    ["FMI", "fmi"],
    ["Fine Manufacturing Industries", "fmi"],
    ["KING Tester CORP", "king"],
    ["dmq", "demeq"],
    ["Medprime", "medprime"],
    ["TRUEMET", "truemet"],
    ["Dynascan", "dynascan"],
    ["Caltech", "caltech"],
  ])("maps CMS brand %s to %s", (brand, slug) => {
    expect(manufacturerForBrand(brand)?.slug).toBe(slug);
  });

  it("does not match unrelated brands", () => {
    expect(manufacturerForBrand("Kingfisher Labs")).toBeUndefined();
    expect(manufacturerForBrand("")).toBeUndefined();
  });

  it("has unique slugs", () => {
    const slugs = MANUFACTURERS.map((m) => m.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
