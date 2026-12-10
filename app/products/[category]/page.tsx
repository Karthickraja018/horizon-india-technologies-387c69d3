import { notFound } from "next/navigation";
import PageHeader from "@/components/common/PageHeader";
import CategoryClient from "@/components/products/CategoryClient";
import JsonLd from "@/components/common/JsonLd";
import { getCategories, getProducts } from "@/lib/api";
import { sortCatalogue, toCatalogueItem } from "@/lib/catalogue";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

type Params = { category: string };
type SearchParams = { type?: string; brand?: string };

export async function generateMetadata({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const cat = (await getCategories()).find((c) => c.slug === params.category);
  if (!cat) return {};
  return pageMetadata({
    title: cat.seoTitle || `${cat.name} Supplier in Tamil Nadu`,
    description: cat.seoDescription || cat.description || `${cat.name} from Horizon India Technologies, Tamil Nadu.`,
    path: `/products/${cat.slug}`,
    image: cat.image || undefined,
    noIndex: Boolean(searchParams.type || searchParams.brand),
  });
}

export default async function CategoryPage({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const [categories, products] = await Promise.all([getCategories(), getProducts(params.category)]);
  const cat = categories.find((c) => c.slug === params.category);
  if (!cat) notFound();

  const items = sortCatalogue(products.map(toCatalogueItem));

  const structured = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: cat.name,
    description: cat.description,
    url: absoluteUrl(`/products/${cat.slug}`),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: absoluteUrl(p.href) })),
    },
  };

  return (
    <>
      <JsonLd data={structured} />
      <PageHeader
        crumbs={[{ name: "Catalogue", href: "/products" }, { name: cat.name }]}
        path={`/products/${cat.slug}`}
        eyebrow="Category"
        title={cat.name}
        lead={cat.description || undefined}
      />
      <CategoryClient items={items} categoryName={cat.name} initialType={searchParams.type} initialBrand={searchParams.brand} />
    </>
  );
}
