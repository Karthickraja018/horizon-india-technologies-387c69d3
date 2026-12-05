import Link from "next/link";
import PageHeader from "@/components/common/PageHeader";
import ProductPhoto from "@/components/products/ProductPhoto";
import ComparisonTable from "@/components/products/ComparisonTable";
import QuoteButton from "@/components/products/QuoteButton";
import { getProducts } from "@/lib/api";
import { pageMetadata } from "@/lib/seo";
import { findVariant } from "@/lib/variants";

export const metadata = pageMetadata({
  title: "Compare Equipment",
  description: "Compare specifications of testing equipment side by side.",
  path: "/products/compare",
  noIndex: true,
});

export default async function ComparePage({ searchParams }: { searchParams: { ids?: string } }) {
  const ids = (searchParams.ids || "").split(",").filter(Boolean).slice(0, 3);
  const all = await getProducts();
  const products = ids.map((id) => all.find((p) => p.id === id)).filter((p): p is NonNullable<typeof p> => Boolean(p));

  // Each family is compared on its featured (or first) model, the one its page opens on.
  const columns = products.map((p) => {
    const v = findVariant(p);
    return {
      product: p,
      model: v?.modelName || p.model,
      column: {
        id: p.id,
        title: p.name,
        subtitle: v?.modelName ? `Model ${v.modelName}${p.variants.length > 1 ? ` (${p.variants.length} models)` : ""}` : undefined,
        href: `/products/${p.categorySlug}/${p.slug}`,
        specs: v?.specs || p.specs,
      },
    };
  });

  return (
    <>
      <PageHeader
        crumbs={[{ name: "Catalogue", href: "/products" }, { name: "Compare" }]}
        path="/products/compare"
        title="Compare equipment"
        lead={products.length >= 2 ? "Specifications are lined up by quantity, so the same measurement sits on one row." : undefined}
      />
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        {products.length < 2 ? (
          <div className="rounded-lg border border-border p-10 text-center">
            <p className="font-medium text-foreground">Choose at least two products to compare.</p>
            <p className="mt-1 text-sm text-muted-foreground">Tick “Compare” on up to three product cards in the catalogue.</p>
            <Link href="/products?view=all" className="btn-primary mt-6 h-11 px-6 text-sm">
              Browse all equipment
            </Link>
          </div>
        ) : (
          <>
            <ul className="mb-8 grid gap-4" style={{ gridTemplateColumns: `repeat(${products.length}, minmax(0, 1fr))` }}>
              {columns.map(({ product, model }) => (
                <li key={product.id} className="flex flex-col overflow-hidden rounded-lg border border-border">
                  <ProductPhoto src={product.image} alt="" sizes="(max-width: 768px) 33vw, 400px" className="border-b border-border" inset="sm" />
                  <div className="flex flex-1 flex-col gap-3 p-3 sm:p-4">
                    <h2 className="text-sm font-semibold leading-snug text-foreground sm:text-base">
                      <Link href={`/products/${product.categorySlug}/${product.slug}`} className="hover:underline underline-offset-2">
                        {product.name}
                      </Link>
                    </h2>
                    <QuoteButton
                      productId={product.id}
                      productName={product.name}
                      model={model}
                      category={product.category}
                      className="mt-auto inline-flex h-10 items-center justify-center rounded-md border border-border px-3 text-sm font-semibold text-primary hover:border-primary/40"
                    >
                      Request a quote
                    </QuoteButton>
                  </div>
                </li>
              ))}
            </ul>
            <ComparisonTable columns={columns.map((c) => c.column)} caption="Specification comparison" firstColumnLabel="Specification" />
          </>
        )}
      </div>
    </>
  );
}
