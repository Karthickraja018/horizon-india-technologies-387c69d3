"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import ProductPhoto from "@/components/products/ProductPhoto";
import Link from "next/link";
import { Check, Download, MessageCircle, Phone } from "lucide-react";
import QuoteButton from "@/components/products/QuoteButton";
import AccessoriesList from "@/components/products/AccessoriesList";
import SpecsTable from "@/components/products/SpecsTable";
import { cn, toSlug } from "@/lib/utils";
import { trackEvent } from "@/lib/gtag";

const CHIP_LIMIT = 12; // more variants than this fall back to a dropdown

type Section = { id: string; label: string };

export default function ProductFamilyClient({
  product,
  initialVariant,
  comparison,
}: {
  product: any;
  initialVariant?: string;
  /** Server-rendered model comparison, shown right after the specifications. */
  comparison?: ReactNode;
}) {
  const variants: any[] = product.variants || [];

  const [activeVariantId, setActiveVariantId] = useState<string>(() => {
    const wanted = initialVariant ? toSlug(initialVariant) : "";
    const match =
      (wanted && variants.find((v) => v.id === initialVariant || toSlug(v.modelName || "") === wanted)) ||
      variants.find((v) => v.featuredVariant) ||
      variants[0];
    return match?.id || "";
  });

  const selectedVariant = variants.find((v) => v.id === activeVariantId) || variants[0] || {};
  const currentModel = selectedVariant.modelName || product.model || product.name;

  // Keep ?variant= in the URL so a configuration can be shared or bookmarked.
  const selectVariant = (id: string) => {
    setActiveVariantId(id);
    const v = variants.find((x) => x.id === id);
    if (v && typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("variant", toSlug(v.modelName || v.id));
      window.history.replaceState(null, "", url.toString());
    }
  };

  const specifications = useMemo(() => {
    const own: Record<string, string> = { ...(selectedVariant.specifications || {}) };
    if (selectedVariant.majorLoads && !own["Test loads"]) own["Test loads"] = selectedVariant.majorLoads;
    if (selectedVariant.minorLoads && !own["Minor loads"]) own["Minor loads"] = selectedVariant.minorLoads;
    if (selectedVariant.resolution && !own["Resolution"]) own["Resolution"] = selectedVariant.resolution;
    const inherited = Object.fromEntries(Object.entries(product.specifications || {}).filter(([k]) => !(k in own)));
    return { ...own, ...inherited } as Record<string, string>;
  }, [selectedVariant, product.specifications]);

  const variantImages: any[] = selectedVariant.images || [];
  const heroImage = variantImages[0]?.media?.url || variantImages[0]?.image?.url || product.image;

  const features: string[] =
    selectedVariant.features?.length > 0 ? selectedVariant.features.map((f: any) => f.feature ?? f) : product.features || [];

  const standards: string[] = (
    selectedVariant.standards?.length > 0 ? selectedVariant.standards.map((s: any) => s.standard ?? s) : product.standardsSupported || []
  ).filter((s: string) => s && s.trim());

  const applications: string[] = (Array.isArray(product.applications) ? product.applications : []).filter((a: string) => a && a.trim());

  const accessories = selectedVariant.accessories?.length > 0 ? selectedVariant.accessories : product.accessories || [];
  const pdfUrl = selectedVariant.downloadablePDF?.url || product.pdf?.url;

  const description = selectedVariant.shortDescription || product.shortDescription;

  const facts = [
    { label: "Brand", value: product.brand },
    { label: "Series", value: product.series && product.series !== product.brand ? product.series : "" },
    { label: "Models", value: variants.length > 1 ? String(variants.length) : "" },
  ].filter((f) => f.value);

  const sections: Section[] = [
    { id: "specifications", label: "Specifications" },
    ...(comparison ? [{ id: "compare", label: "Compare models" }] : []),
    ...(accessories.length > 0 ? [{ id: "accessories", label: "Accessories" }] : []),
    ...(applications.length > 0 || standards.length > 0 ? [{ id: "applications", label: "Applications" }] : []),
  ];

  const whatsappHref = `https://wa.me/919751458300?text=${encodeURIComponent(
    `Hi, I'd like a quote for the ${product.name} (${currentModel}).`,
  )}`;

  return (
    <>
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-start">
        {/* Image */}
        <div className="lg:col-span-6 lg:sticky lg:top-28">
          <ProductPhoto
            key={heroImage}
            src={heroImage}
            alt={`${product.name}, model ${currentModel}`}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="sm:aspect-square border border-border rounded-xl"
            inset="lg"
            priority
          />
        </div>

        {/* Details */}
        <div className="lg:col-span-6 flex flex-col min-w-0">
          {product.categorySlug && (
            <Link
              href={`/products/${product.categorySlug}`}
              className="self-start text-sm font-medium text-hero-accent hover:text-hero-accent-hover mb-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {product.subCategory || product.category}
            </Link>
          )}
          <h1 className="text-3xl sm:text-4xl xl:text-5xl font-bold tracking-tight text-foreground leading-[1.1] mb-3">{product.name}</h1>
          <p className="text-sm text-muted-foreground mb-6">
            Model <span className="font-semibold text-foreground">{currentModel}</span>
          </p>

          {description && <p className="text-base md:text-lg text-foreground leading-relaxed mb-4">{description}</p>}
          {product.description && product.description !== description && (
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6 max-w-prose">{product.description}</p>
          )}

          {facts.length > 0 && (
            <dl className="flex flex-wrap gap-x-8 gap-y-3 py-4 mb-6 border-y border-border">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-xs text-muted-foreground">{f.label}</dt>
                  <dd className="text-sm font-semibold text-foreground">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {/* Model selector */}
          {variants.length > 1 && (
            <fieldset className="mb-6">
              <legend className="text-sm font-semibold text-foreground mb-3">
                Choose a model <span className="font-normal text-muted-foreground">({variants.length})</span>
              </legend>
              {variants.length <= CHIP_LIMIT ? (
                <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Model">
                  {variants.map((v) => {
                    const on = v.id === activeVariantId;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        onClick={() => selectVariant(v.id)}
                        className={cn(
                          "inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border text-sm font-semibold text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          on
                            ? "border-hero-accent bg-hero-accent/10 text-foreground"
                            : "border-border bg-background text-foreground hover:border-hero-accent/50",
                        )}
                      >
                        {on && <Check className="w-3.5 h-3.5 text-hero-accent shrink-0" aria-hidden />}
                        {v.modelName}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <select
                  aria-label="Model"
                  className="w-full h-12 px-3.5 bg-background border border-border rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-hero-accent"
                  value={activeVariantId}
                  onChange={(e) => selectVariant(e.target.value)}
                >
                  {variants.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.modelName}
                    </option>
                  ))}
                </select>
              )}
              {selectedVariant.type && (
                <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">
                  {selectedVariant.type}
                </p>
              )}
            </fieldset>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <QuoteButton
              productName={product.name}
              model={currentModel}
              category={product.category}
              className="flex-1 btn-primary h-12 text-sm"
            >
              Request a quote for {currentModel.length > 22 ? "this model" : currentModel}
            </QuoteButton>
            <div className="flex gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { source: "product_page", product: product.name })}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 h-12 px-5 rounded-md border border-border bg-card text-sm font-semibold text-foreground hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden /> WhatsApp
              </a>
              <a
                href="tel:+919751458300"
                aria-label="Call Horizon India Technologies"
                className="inline-flex items-center justify-center h-12 w-12 rounded-md border border-border bg-card text-foreground hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Phone className="w-4 h-4" aria-hidden />
              </a>
            </div>
          </div>

          {features.length > 0 && (
            <section aria-labelledby="features-heading">
              <h2 id="features-heading" className="text-base font-semibold text-foreground mb-4">
                Key features
              </h2>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                {features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-foreground leading-relaxed">
                    <Check className="w-4 h-4 mt-0.5 text-hero-accent shrink-0" aria-hidden />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {pdfUrl && (
            <a
              href={pdfUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-8 self-start inline-flex items-center gap-2 text-sm font-semibold text-hero-accent hover:text-hero-accent-hover rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Download className="w-4 h-4" aria-hidden /> Download brochure (PDF)
            </a>
          )}
        </div>
      </div>

      {/* In-page navigation */}
      {sections.length > 1 && <SectionNav sections={sections} />}

      <section id="specifications" className="scroll-mt-40 pt-12 md:pt-16">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Specifications</h2>
        <p className="text-sm text-muted-foreground mb-6 md:mb-8">
          For model <span className="font-semibold text-foreground">{currentModel}</span>
          {variants.length > 1 && ". Choose another model above to update this table."}
        </p>
        <div className="max-w-4xl">
          {Object.keys(specifications).length > 0 ? (
            <SpecsTable key={activeVariantId} specifications={specifications} />
          ) : (
            <p className="text-sm text-muted-foreground">Detailed specifications are available on request.</p>
          )}
        </div>
      </section>

      {comparison && (
        <section id="compare" className="scroll-mt-40 pt-16 md:pt-20">
          {comparison}
        </section>
      )}

      {accessories.length > 0 && (
        <section id="accessories" className="scroll-mt-40 pt-16 md:pt-20">
          <AccessoriesList accessories={accessories} />
        </section>
      )}

      {(applications.length > 0 || standards.length > 0) && (
        <section id="applications" className="scroll-mt-40 pt-16 md:pt-20 grid md:grid-cols-2 gap-10 lg:gap-16">
          {applications.length > 0 && (
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">Applications</h2>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                {applications.map((a, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-foreground leading-relaxed">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-hero-accent shrink-0" aria-hidden />
                    {a.trim()}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {standards.length > 0 && (
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">Standards</h2>
              <ul className="flex flex-wrap gap-2">
                {standards.map((s, i) => (
                  <li key={i} className="inline-flex items-center px-3 py-1.5 rounded-md border border-border bg-card text-sm font-medium text-foreground">
                    {s.trim()}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}
    </>
  );
}

/** Sticky jump links that highlight the section in view. */
function SectionNav({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-160px 0px -55% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-[88px] z-30 mt-12 md:mt-16 -mx-4 sm:-mx-6 lg:-mx-12 px-4 sm:px-6 lg:px-12 bg-background/95 backdrop-blur border-y border-border"
    >
      <ul className="flex gap-1 overflow-x-auto scrollbar-none">
        {sections.map((s) => (
          <li key={s.id} className="shrink-0">
            <a
              href={`#${s.id}`}
              aria-current={active === s.id ? "true" : undefined}
              className={cn(
                "relative inline-flex items-center h-12 px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                active === s.id ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {s.label}
              <span
                className={cn("absolute left-3 right-3 bottom-0 h-0.5 rounded-full transition-colors", active === s.id ? "bg-hero-accent" : "bg-transparent")}
                aria-hidden
              />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
