"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Download, MessageCircle, Phone } from "lucide-react";
import QuoteButton from "@/components/products/QuoteButton";
import AccessoriesList from "@/components/products/AccessoriesList";
import ProductGallery from "@/components/products/ProductGallery";
import ShareLink from "@/components/products/ShareLink";
import AddToQuoteButton from "@/components/quote/AddToQuoteButton";
import { keySpecs } from "@/lib/specs";
import { manufacturerForBrand } from "@/lib/manufacturers";
import { CONTACT, whatsappLink } from "@/lib/site";
import { cn, toSlug } from "@/lib/utils";
import { trackEvent } from "@/lib/gtag";
import { findVariant } from "@/lib/variants";
import type { Product } from "@/types";

const CHIP_LIMIT = 12; // more models than this use a select

export default function ProductFamilyClient({ product, initialVariant }: { product: Product; initialVariant?: string }) {
  const variants = product.variants;
  const [activeId, setActiveId] = useState(() => findVariant(product, initialVariant)?.id || "");
  const selected = variants.find((v) => v.id === activeId) || variants[0];
  const currentModel = selected?.modelName || product.model || product.name;

  // Keep ?variant= in the URL so a model can be shared, bookmarked or quoted.
  const selectVariant = (id: string) => {
    setActiveId(id);
    const v = variants.find((x) => x.id === id);
    if (!v) return;
    const url = new URL(window.location.href);
    url.searchParams.set("variant", toSlug(v.modelName || v.id));
    window.history.replaceState(window.history.state, "", url.toString());
    trackEvent("select_model", { product: product.name, model: v.modelName });
  };

  const specs = selected ? selected.specs : product.specs;
  // Dealer site: a short overview only. Full figures come with the quotation or the brochure.
  const summary = keySpecs(specs, 4);
  const manufacturer = manufacturerForBrand(product.brand);
  const images = selected && selected.images.length > 0 ? [...selected.images, ...product.gallery] : product.gallery;
  const features = selected && selected.features.length > 0 ? selected.features : product.features;
  const accessories = selected && selected.accessories.length > 0 ? selected.accessories : product.accessories;
  const pdfUrl = selected?.pdfUrl || product.pdfUrl;
  const lead = selected?.shortDescription || product.shortDescription;

  const facts = [
    { label: "Series", value: product.series && product.series !== product.brand ? product.series : "" },
  ].filter((f) => f.value);

  return (
    <>
      <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:sticky lg:top-[96px] lg:col-span-6">
          <ProductGallery images={images} title={`${product.name}, model ${currentModel}`} />
        </div>

        <div className="flex min-w-0 flex-col lg:col-span-6">
          {product.subCategory && (
            <Link href={`/products/${product.categorySlug}?type=${encodeURIComponent(product.subCategory)}`} className="self-start text-sm font-semibold text-accent hover:text-accent-hover hover:underline underline-offset-2">
              {product.subCategory}
            </Link>
          )}
          <h1 className="mt-2 font-heading text-3xl font-bold leading-[1.1] tracking-tight text-primary sm:text-4xl [text-wrap:balance]">{product.name}</h1>
          <p className="mt-2 text-[15px] text-muted-foreground" aria-live="polite">
            {manufacturer ? (
              <>
                By{" "}
                <Link href={`/manufacturers/${manufacturer.slug}`} className="font-semibold text-accent hover:text-accent-hover hover:underline underline-offset-2">
                  {manufacturer.name}
                </Link>
                {" · "}
              </>
            ) : product.brand ? (
              <>By {product.brand} · </>
            ) : null}
            Model <span className="font-semibold text-foreground">{currentModel}</span>
            {selected?.type && <> · {selected.type}</>}
          </p>

          {lead && <p className="mt-5 text-base leading-relaxed text-foreground md:text-lg">{lead}</p>}

          {summary.length > 0 && (
            <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border [&>div:last-child:nth-child(odd)]:col-span-2" aria-label={`At a glance: ${currentModel}`}>
              {summary.map((s) => (
                <div key={s.id} className="bg-background p-3.5 sm:p-4">
                  <dt className="text-sm text-muted-foreground">{s.label}</dt>
                  <dd className="mt-0.5 font-heading text-[15px] font-bold leading-snug text-primary sm:text-base">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {variants.length > 1 && (
            <fieldset className="mt-6">
              <legend className="mb-3 text-sm font-semibold text-foreground">
                Choose a model
              </legend>
              {variants.length <= CHIP_LIMIT ? (
                <div className="flex flex-wrap gap-2">
                  {variants.map((v) => {
                    const on = v.id === activeId;
                    return (
                      <label
                        key={v.id}
                        className={cn(
                          "inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-md border px-3.5 text-sm font-semibold has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                          on ? "border-primary bg-primary/[0.04] text-primary" : "border-border text-foreground hover:border-primary/40",
                        )}
                      >
                        <input type="radio" name="model" value={v.id} checked={on} onChange={() => selectVariant(v.id)} className="sr-only" />
                        {on && <Check className="h-4 w-4 shrink-0" aria-hidden />}
                        {v.modelName}
                      </label>
                    );
                  })}
                </div>
              ) : (
                <select
                  aria-label="Model"
                  value={activeId}
                  onChange={(e) => selectVariant(e.target.value)}
                  className="h-12 w-full rounded-md border border-input bg-background px-3.5 text-[15px] font-medium"
                >
                  {variants.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.modelName}
                    </option>
                  ))}
                </select>
              )}
            </fieldset>
          )}

          <div className="mt-6 flex flex-col gap-3">
            <QuoteButton
              productId={product.id}
              productName={product.name}
              model={currentModel}
              category={product.category}
              className="btn-primary h-12 w-full px-5 text-[15px]"
            >
              Request a quote{currentModel.length <= 22 ? ` for ${currentModel}` : ""}
            </QuoteButton>
            <div className="flex gap-3">
              <AddToQuoteButton
                className="flex-1"
                item={{
                  productId: product.id,
                  productName: product.name,
                  href: `/products/${product.categorySlug}/${product.slug}`,
                  variantId: selected?.id,
                  model: currentModel,
                  accessoryOptions: accessories.filter((a) => a.category === "optional").map((a) => a.name),
                }}
              />
              <a
                href={whatsappLink(`Hi, I'd like a quote for the ${product.name} (model ${currentModel}).`)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ask on WhatsApp"
                onClick={() => trackEvent("whatsapp_click", { source: "product_page", product: product.name, model: currentModel })}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-border px-4 text-[15px] font-semibold text-foreground hover:border-primary/40"
              >
                <MessageCircle className="h-4 w-4" aria-hidden /> <span className="hidden sm:inline">WhatsApp</span>
              </a>
              <a
                href={CONTACT.phoneHref}
                aria-label={`Call ${CONTACT.phoneDisplay}`}
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-border text-foreground hover:border-primary/40"
              >
                <Phone className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
            <ShareLink title={product.name} model={variants.length > 1 ? currentModel : undefined} />
          {pdfUrl && (
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("datasheet_download", { product: product.name, model: currentModel })}
              className="inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-accent hover:text-accent-hover hover:underline underline-offset-2"
            >
              <Download className="h-4 w-4" aria-hidden /> Download datasheet (PDF)
            </a>
          )}
          </div>

          {facts.length > 0 && (
            <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-5">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-sm text-muted-foreground">{f.label}</dt>
                  <dd className="text-[15px] font-semibold text-foreground">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {features.length > 0 && (
            <section aria-labelledby="features-heading" className="mt-8">
              <h2 id="features-heading" className="text-base font-semibold text-foreground">
                Key features
              </h2>
              <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {features.slice(0, 6).map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-foreground">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {product.description && product.description !== lead && (
            <p className="mt-8 max-w-prose text-[15px] leading-relaxed text-muted-foreground">{product.description}</p>
          )}
        </div>
      </div>

      {(accessories.length > 0 || product.applications.length > 0) && (
        <div className="mt-12 grid gap-12 border-t border-border pt-10 md:mt-16 md:pt-14 lg:grid-cols-2 lg:gap-16">
          {product.applications.length > 0 && (
            <section aria-labelledby="applications-title">
              <h2 id="applications-title" className="mb-5 font-heading text-2xl font-bold text-primary">
                Used for
              </h2>
              <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {product.applications.slice(0, 10).map((a) => (
                  <li key={a} className="flex items-start gap-2.5 text-[15px] text-foreground">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                    {a}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {accessories.length > 0 && (
            <section id="accessories">
              <AccessoriesList accessories={accessories} />
            </section>
          )}
        </div>
      )}
    </>
  );
}
