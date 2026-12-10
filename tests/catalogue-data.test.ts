import { existsSync } from "fs";
import { join } from "path";
import { describe, expect, it } from "vitest";
import { catalogueData } from "@/lib/catalogue-data";
import { getCategories, getProductBySlug, getProducts } from "@/lib/api";

describe("static catalogue", () => {
  it("loads every product with a photo that exists in public/images/products", async () => {
    const products = await getProducts();
    expect(products.length).toBe(catalogueData().products.length);
    expect(products.length).toBeGreaterThan(40);
    for (const p of products) {
      expect(p.image, `${p.name} has no photo`).toMatch(/^\/images\/products\//);
      expect(existsSync(join(process.cwd(), "public", p.image)), `${p.image} is missing`).toBe(true);
    }
  });

  it("gives every product a category and a unique URL slug", async () => {
    const products = await getProducts();
    expect(products.every((p) => p.categorySlug && p.slug)).toBe(true);
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
  });

  it("attaches models to their family and accessories to models or families", async () => {
    const brinell = await getProductBySlug("brinell-hardness-testing-machine");
    expect(brinell?.variants.length).toBeGreaterThan(0);
    expect(brinell?.brand).toBe("FMI");
    expect(brinell?.accessories.length + brinell!.variants.reduce((n, v) => n + v.accessories.length, 0)).toBeGreaterThan(0);
  });

  it("returns null for an unknown product", async () => {
    expect(await getProductBySlug("does-not-exist")).toBeNull();
  });

  it("lists categories with counts and a picture", async () => {
    const categories = await getCategories();
    expect(categories.length).toBe(7);
    for (const c of categories) {
      expect(c.instrumentCount).toBeGreaterThan(0);
      expect(c.image, `${c.name} has no picture`).toBeTruthy();
    }
  });
});
