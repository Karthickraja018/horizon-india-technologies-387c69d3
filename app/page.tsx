import { existsSync } from "node:fs";
import path from "node:path";
import HeroSection from "@/components/home/HeroSection";
import ManufacturerStrip from "@/components/home/ManufacturerStrip";
import ExploreEquipment from "@/components/home/ExploreEquipment";
import CredibilityStrip from "@/components/home/CredibilityStrip";
import IndustriesSection from "@/components/home/IndustriesSection";
import ServicesSection from "@/components/home/ServicesSection";
import CTABand from "@/components/home/CTABand";
import { getCategories, getProducts } from "@/lib/api";
import { curatedSelection, sortCatalogue, toCatalogueItem, type CatalogueItem } from "@/lib/catalogue";
import { industryShowcase } from "@/lib/industries";
import { pageMetadata } from "@/lib/seo";
import { SHOWROOM, modelUrl } from "@/lib/showroom";

export const metadata = {
  ...pageMetadata({
    title: "Material Testing Equipment Supplier in Tamil Nadu",
    description:
      "Hardness testers, universal testing machines, microscopes and profile projectors from FMI, TRUEMET, Medprime, FIE, KING and more, with installation, calibration and service from Karur and Coimbatore.",
    path: "/",
  }),
  // The home page uses the full default title rather than the "| Horizon..." template.
  title: { absolute: "Horizon India Technologies | Material Testing Equipment, Tamil Nadu" },
};

const PER_CATEGORY = 4;

/** Showroom machines that have a 3D model file in public/models. Checked at build time. */
function availableModels(): Record<string, string> {
  const found: Record<string, string> = {};
  for (const m of SHOWROOM) {
    if (existsSync(path.join(process.cwd(), "public", modelUrl(m.id)))) found[m.id] = modelUrl(m.id);
  }
  return found;
}

export default async function HomePage() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);
  const items = sortCatalogue(products.filter((p) => p.categorySlug).map(toCatalogueItem));

  // Largest range first: it is the most common enquiry.
  const showcase = [...categories].sort((a, b) => b.modelCount - a.modelCount);

  // Only what the home page shows is sent to the browser.
  const byCategory: Record<string, CatalogueItem[]> = {};
  for (const c of showcase) {
    const inCat = items.filter((i) => i.categorySlug === c.slug && !i.isAccessory);
    byCategory[c.slug] = [...inCat.filter((i) => i.isFeatured), ...inCat.filter((i) => !i.isFeatured)].slice(0, PER_CATEGORY);
  }

  return (
    <>
      <HeroSection models={availableModels()} />
      <ManufacturerStrip />
      <ExploreEquipment categories={showcase} curated={curatedSelection(items, showcase, 8)} byCategory={byCategory} />
      <CredibilityStrip />
      <IndustriesSection industries={industryShowcase(items)} />
      <ServicesSection />
      <CTABand />
    </>
  );
}
