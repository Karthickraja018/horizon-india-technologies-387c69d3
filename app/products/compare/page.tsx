import { Suspense } from "react";
import Link from "next/link";
import PageHeader from "@/components/common/PageHeader";
import ProductPhoto from "@/components/products/ProductPhoto";
import ComparisonTable from "@/components/products/ComparisonTable";
import CompareModelPicker from "@/components/products/CompareModelPicker";
import QuoteButton from "@/components/products/QuoteButton";
import AddToQuoteButton from "@/components/quote/AddToQuoteButton";
import { getProducts } from "@/lib/api";
import { pageMetadata } from "@/lib/seo";
import { findVariant } from "@/lib/variants";
import { toSlug } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Compare Equipment",
  description: "Compare specifications of testing equipment side by side.",
  path: "/products/compare",
  noIndex: true,
});

type SearchParams = Record<string, string | string[] | undefined>;

export default async function ComparePage({ searchParams }: { searchParams: SearchParams }) {
  const ids = String(searchParams.ids || "")
    .split(",")
    .filter(Boolean)
    .slice(0, 3);
  const all = await getProducts();
  const requested = ids
    .map((id) => all.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p) && !p!.isAccessory);

  // Only equipment of one category is compared: rows of a hardness tester and a microscope
  // would line up nothing. Anything else in the link is listed, not compared.
  const category = requested[0]?.categorySlug;
  const products = requested.filter((p) => p.categorySlug === category);
  const excluded = requested.filter((p) => p.categorySlug !== category);

  // Each column compares one model, chosen per column (?m<id>=<model>); default: the model the product page opens on.
  const columns = products.map((p) => {
    const wanted = searchParams[`m${p.id}`];
    const v = findVariant(p, typeof wanted === "string" ? wanted : undefined);
    const model = v?.modelName || p.model;
    return {
      product: p,
      variant: v,
      model,
      column: {
        id: p.id,
        title: p.name,
        subtitle: model ? `Model ${model}` : undefined,
        href: `/products/${p.categorySlug}/${p.slug}${v && p.variants.length > 1 ? `?variant=${toSlug(v.modelName)}` : ""}`,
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
        lead={
          products.length >= 2
            ? `${products[0].category}: one model per column. Rows line up by quantity, so the same measurement sits on one row.`
            : undefined
        }
      />
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        {excluded.length > 0 && (
          <p role="note" className="mb-6 rounded-md border border-border bg-surface px-4 py-3 text-sm text-foreground">
            Not compared: {excluded.map((p) => p.name).join(", ")}. Equipment is compared within one category (
            {products[0]?.category}).
          </p>
        )}
        {products.length < 2 ? (
          <div className="rounded-md border border-border p-10 text-center">
            <p className="font-medium text-foreground">Choose at least two products from the same category to compare.</p>
            <p className="mt-1 text-sm text-muted-foreground">Tick “Compare” on up to three product cards in a category.</p>
            <Link href={category ? `/products/${category}` : "/products"} className="btn-primary mt-6 h-11 px-6 text-sm">
              {category ? `Back to ${requested[0].category}` : "Browse the catalogue"}
            </Link>
          </div>
        ) : (
          <>
            <ul className="mb-8 grid gap-3 sm:gap-4" style={{ gridTemplateColumns: `repeat(${products.length}, minmax(0, 1fr))` }}>
              {columns.map(({ product, variant, model }) => (
                <li key={product.id} className="flex flex-col overflow-hidden rounded-md border border-border">
                  <ProductPhoto src={product.image} alt="" sizes="(max-width: 768px) 33vw, 400px" className="aspect-[4/3] border-b border-border" inset="sm" />
                  <div className="flex flex-1 flex-col gap-3 p-3 sm:p-4">
                    <h2 className="text-sm font-semibold leading-snug text-foreground sm:text-base">
                      <Link href={`/products/${product.categorySlug}/${product.slug}`} className="hover:underline underline-offset-2">
                        {product.name}
                      </Link>
                    </h2>
                    {product.variants.length > 1 && variant ? (
                      <Suspense fallback={<p className="text-sm font-semibold text-foreground">Model {model}</p>}>
                        <CompareModelPicker
                          productId={product.id}
                          productName={product.name}
                          value={toSlug(variant.modelName)}
                          models={product.variants.map((v) => ({ slug: toSlug(v.modelName), name: v.modelName }))}
                        />
                      </Suspense>
                    ) : (
                      model && <p className="text-sm text-muted-foreground">Model <span className="font-semibold text-foreground">{model}</span></p>
                    )}
                    <div className="mt-auto flex flex-col gap-2">
                      <QuoteButton
                        productId={product.id}
                        productName={product.name}
                        model={model}
                        category={product.category}
                        className="btn-primary h-10 px-3 text-sm"
                      >
                        Request a quote
                      </QuoteButton>
                      <AddToQuoteButton
                        compact
                        item={{
                          productId: product.id,
                          productName: product.name,
                          href: `/products/${product.categorySlug}/${product.slug}`,
                          variantId: variant?.id,
                          model,
                        }}
                      />
                    </div>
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
