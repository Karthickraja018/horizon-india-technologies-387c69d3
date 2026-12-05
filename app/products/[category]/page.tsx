import { getCategories, getProducts } from "@/lib/api";
import { notFound } from "next/navigation";
import CategoryClient from "@/components/products/CategoryClient";
import type { Metadata } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.horizonindiatechnologies.com";

export async function generateMetadata({ params }: { params: { category: string } }): Promise<Metadata> {
  const categories = await getCategories();
  const cat = categories.find((c) => c.slug === params.category);
  if (!cat) return {};
  const title = `${cat.name} | Horizon India Technologies`;
  const description = cat.description || `Browse ${cat.name} equipment from Horizon India Technologies.`;
  return {
    title,
    description,
    openGraph: { title, description, url: `${SITE_URL}/products/${cat.slug}` },
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: { category: string };
  searchParams?: { type?: string };
}) {
  const categorySlug = params.category;
  const categories = await getCategories();
  const cat = categories.find(c => c.slug === categorySlug);

  if (!cat) {
    notFound();
  }

  const prods = await getProducts(categorySlug);

  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Catalogue", item: `${SITE_URL}/products` },
      { "@type": "ListItem", position: 3, name: cat.name, item: `${SITE_URL}/products/${cat.slug}` },
    ],
  };

  return (
    <div className="bg-background min-h-screen pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }}
      />
      <CategoryClient category={cat} products={prods} initialType={searchParams?.type} />
    </div>
  );
}
