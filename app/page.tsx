import HomeDiscovery, { type CatalogueItem } from "@/components/home/HomeDiscovery";
import TrustBar from "@/components/home/TrustBar";
import ServicesSection from "@/components/home/ServicesSection";
import Testimonials from "@/components/home/Testimonials";
import CTABand from "@/components/home/CTABand";
import type { Metadata } from "next";

import { getCategories, getProducts } from "@/lib/api";

export const metadata: Metadata = {
  title: "Horizon India Technologies | Industrial Testing Equipment Supplier Tamil Nadu",
  description:
    "Horizon India Technologies – trusted supplier of material testing, metrology & quality control equipment in Tamil Nadu. Precision calibration services.",
};

export default async function HomePage() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);

  // Only what the home page lists and searches, so the client bundle stays small.
  const catalogue: CatalogueItem[] = products.map((p) => {
    const variantModels = (p.variants || []).map((v) => v.modelName).filter(Boolean);
    return {
      id: p.id,
      name: p.name,
      slug: p.slug,
      categorySlug: p.categorySlug,
      categoryName: p.category,
      subCategory: p.subCategory || undefined,
      image: typeof p.image === "string" && p.image ? p.image : undefined,
      models: variantModels.length > 0 ? variantModels : p.model ? [p.model] : [],
    };
  });

  // Instruments before accessory listings; otherwise the API's alphabetical order.
  const isAccessory = (item: CatalogueItem) => /accessor/i.test(item.name);
  catalogue.sort((a, b) => Number(isAccessory(a)) - Number(isAccessory(b)));

  return (
    <>
      <HomeDiscovery categories={categories} products={catalogue} />
      <TrustBar />
      <ServicesSection />
      <Testimonials />
      <CTABand />
    </>
  );
}
