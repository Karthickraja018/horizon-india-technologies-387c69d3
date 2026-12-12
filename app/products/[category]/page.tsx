import { notFound, redirect } from "next/navigation";
import PageHeader from "@/components/common/PageHeader";
import ProductCard from "@/components/products/ProductCard";
import InlineCtaBlock from "@/components/forms/InlineCtaBlock";
import JsonLd from "@/components/common/JsonLd";
import { getCategories, getProducts } from "@/lib/api";
import { toRangeItems } from "@/lib/catalogue";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

type Params = { category: string };
type SearchParams = { type?: string };

export async function generateMetadata({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const cat = (await getCategories()).find((c) => c.slug === params.category);
  if (!cat) return {};
  return pageMetadata({
    title: cat.seoTitle || `${cat.name} Supplier in Tamil Nadu`,
    description: cat.seoDescription || cat.description || `${cat.name} from Horizon India Technologies, Tamil Nadu.`,
    path: `/products/${cat.slug}`,
    image: cat.image || undefined,
  });
}

export default async function CategoryPage({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const [categories, products] = await Promise.all([getCategories(), getProducts(params.category)]);
  const cat = categories.find((c) => c.slug === params.category);
  if (!cat) notFound();

  const items = toRangeItems(products);

  // ?type= addresses used to filter this list; each type now has its own page.
  const typed = searchParams.type && items.find((i) => i.name === searchParams.type);
  if (typed) redirect(typed.href);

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
      <div className="mx-auto max-w-[1320px] px-4 pb-16 pt-6 sm:px-6 md:pt-10 lg:px-8">
        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {items.map((item, i) => (
            <li key={item.id}>
              <ProductCard item={item} headingLevel="h2" showTypes priority={i < 3} />
            </li>
          ))}
        </ul>

        <div className="mt-12 md:mt-16">
          <InlineCtaBlock
            title={`Not sure which ${cat.name.toLowerCase()} equipment fits?`}
            description="Tell us what you need to test and how many samples a day. We will suggest the right machine and send a quotation."
            primaryCta="Get a recommendation"
            secondaryCta="Call us"
          />
        </div>
      </div>
    </>
  );
}
