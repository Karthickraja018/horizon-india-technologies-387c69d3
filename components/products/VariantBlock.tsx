import { Check, ChevronDown } from "lucide-react";
import AccessoriesList from "@/components/products/AccessoriesList";
import BrochureLink from "@/components/products/BrochureLink";
import ProductGallery from "@/components/products/ProductGallery";
import SpecTable from "@/components/products/SpecTable";
import VariantActions from "@/components/products/VariantActions";
import { productHref } from "@/lib/ranges";
import { allAccessories, allFeatures, specTable } from "@/lib/specTable";
import type { Product } from "@/types";

/** One type within a range: photo, brochure, technical details, features and quote actions. */
export default function VariantBlock({ product, wanted, first }: { product: Product; wanted?: string; first: boolean }) {
  const table = specTable(product);
  const features = allFeatures(product);
  const accessories = allAccessories(product);
  const models = product.variants.map((v) => ({ id: v.id, name: v.modelName }));
  const modelLine = product.isAccessory ? "" : models.map((m) => m.name).join(", ") || product.model;
  // One or two models fit beside the photo; more need the full width.
  const wide = table.columns.length > 2;
  const headingId = `${product.slug}-title`;

  const specs = table.rows.length > 0 && (
    <section aria-label={`${product.name}: ${product.isAccessory ? "items" : "technical specifications"}`}>
      <h3 className="mb-3 text-base font-semibold text-foreground">{product.isAccessory ? "Items" : "Technical specifications"}</h3>
      <SpecTable data={table} caption={`${product.name} ${product.isAccessory ? "items" : "technical specifications"}`} />
      {table.unconfirmed.length > 0 && (
        <p className="mt-2 text-sm text-muted-foreground">Confirmed with the quotation: {table.unconfirmed.join(", ")}.</p>
      )}
    </section>
  );

  return (
    <article id={product.slug} aria-labelledby={headingId} className="scroll-mt-[96px] rounded-lg border border-border bg-card">
      <header className="border-b border-border bg-surface px-4 py-4 sm:px-6">
        <h2 id={headingId} className="font-heading text-2xl font-bold leading-tight tracking-tight text-primary md:text-3xl [text-wrap:balance]">
          {product.name}
        </h2>
        {modelLine && (
          <p className="mt-1 text-[15px] text-muted-foreground">
            {models.length > 1 ? "Models" : "Model"} <span className="font-semibold text-foreground">{modelLine}</span>
          </p>
        )}
      </header>

      <div className="flex flex-col gap-8 p-4 sm:p-6">
        <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-3 lg:col-span-5">
            <ProductGallery images={product.gallery} title={product.name} priority={first} />
            <BrochureLink href={product.pdfUrl || `/brochures/${product.slug}.pdf`} product={product.name} />
          </div>
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-7">
            {!wide && specs}
            {(product.shortDescription || product.description) && (
              <div>
                {product.shortDescription && <p className="text-base leading-relaxed text-foreground md:text-lg">{product.shortDescription}</p>}
                {product.description && product.description !== product.shortDescription && (
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{product.description}</p>
                )}
              </div>
            )}
            {features.length > 0 && (
              <section aria-label={`${product.name}: features`}>
                <h3 className="text-base font-semibold text-foreground">Features</h3>
                <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-foreground">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {product.applications.length > 0 && (
              <p className="text-[15px] leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">Used for: </span>
                {product.applications.join(", ")}
              </p>
            )}
          </div>
        </div>

        {wide && specs}

        {accessories.length > 0 && (
          <details className="group rounded-md border border-border">
            <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-3 px-4 text-[15px] font-semibold text-foreground [&::-webkit-details-marker]:hidden">
              Standard and optional accessories
              <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <div className="border-t border-border p-4 sm:p-5">
              <AccessoriesList accessories={accessories} hideHeading />
            </div>
          </details>
        )}

        <div className="border-t border-border pt-5">
          <VariantActions
            productId={product.id}
            productName={product.name}
            category={product.category}
            href={productHref(product)}
            fallbackModel={product.model}
            models={models}
            accessoryOptions={accessories.filter((a) => a.category === "optional").map((a) => a.name)}
            isAccessory={product.isAccessory}
            wanted={wanted}
          />
        </div>
      </div>
    </article>
  );
}
