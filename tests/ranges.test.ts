import { describe, expect, it } from "vitest";
import { getCategories, getProducts } from "@/lib/api";
import { curatedSelection } from "@/lib/catalogue";
import { buildBrochure } from "@/lib/brochure";
import { buildRanges, productHref } from "@/lib/ranges";
import { GROUPS } from "@/lib/grouping";
import { mergeCells, specTable } from "@/lib/specTable";

describe("product ranges", () => {
  it("puts every product on exactly one range page", async () => {
    const products = await getProducts();
    const listed = buildRanges(products).flatMap((r) => r.products.map((p) => p.id));
    expect(listed.sort()).toEqual(products.map((p) => p.id).sort());
  });

  it("follows lib/grouping.ts, in its order", async () => {
    const ranges = buildRanges(await getProducts());
    expect(ranges.map((r) => [r.name, r.products.map((p) => p.name)])).toEqual(
      GROUPS.flatMap((g) => g.pages.map((page) => [page.name, page.products])),
    );
  });

  it("shows the Vickers types as variants of one range", async () => {
    const range = buildRanges(await getProducts()).find((r) => r.slug === "vickers-hardness-testers")!;
    expect(range.products.map((p) => p.name)).toContain("Computerised Vickers Hardness Tester");
    expect(range.products.length).toBe(3);
    expect(productHref(range.products[0])).toBe(`/products/testing-machines/vickers-hardness-testers#${range.products[0].slug}`);
  });

  it("keeps range and product addresses distinct", async () => {
    const products = await getProducts();
    const slugs = [...buildRanges(products).map((r) => r.slug), ...products.map((p) => p.slug)];
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});

describe("home page selection", () => {
  it("orders each category's instruments with one from each range first", async () => {
    const [categories, products] = await Promise.all([getCategories(), getProducts()]);
    const groups = curatedSelection(products, categories);
    expect(groups.map(({ category }) => category.slug)).toEqual(categories.map((category) => category.slug));

    for (const { category, items } of groups) {
      const available = products.filter((product) => product.categorySlug === category.slug && !product.isAccessory);
      expect(items.map((item) => item.id).sort()).toEqual(available.map((item) => item.id).sort());
      const firstInEachRange = buildRanges(available).map((range) => range.products[0]);
      expect(items.slice(0, firstInEachRange.length)).toEqual(firstInEachRange);
    }
  });
});

describe("specification tables", () => {
  it("gives every row one value per column", async () => {
    for (const p of await getProducts()) {
      const table = specTable(p);
      for (const row of table.rows) expect(row.values.length, `${p.name}: ${row.label}`).toBe(table.columns.length);
    }
  });

  it("merges equal neighbouring values", () => {
    expect(mergeCells(["a", "a", "b", "a"])).toEqual([
      { value: "a", span: 2 },
      { value: "b", span: 1 },
      { value: "a", span: 1 },
    ]);
  });
});

describe("brochures", () => {
  it("builds a PDF for every range", async () => {
    for (const r of buildRanges(await getProducts())) {
      const bytes = await buildBrochure(r.name, r.products);
      expect(Buffer.from(bytes.slice(0, 5)).toString(), r.name).toBe("%PDF-");
    }
  }, 60_000);
});
