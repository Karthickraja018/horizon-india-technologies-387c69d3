import type { Product } from "@/types";
import { toSlug } from "@/lib/utils";

/** The model named by `?variant=` (id or model-name slug), else the featured model, else the first. */
export function findVariant(product: Product, wanted?: string) {
  const w = wanted ? toSlug(wanted) : "";
  return (
    (w && product.variants.find((v) => v.id === wanted || toSlug(v.modelName) === w)) ||
    product.variants.find((v) => v.featuredVariant) ||
    product.variants[0]
  );
}
