"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import QuoteButton from "@/components/products/QuoteButton";
import AddToQuoteButton from "@/components/quote/AddToQuoteButton";
import { whatsappLink } from "@/lib/site";
import { toSlug } from "@/lib/utils";
import { trackEvent } from "@/lib/gtag";

interface Props {
  productId: string;
  productName: string;
  category: string;
  href: string;
  /** Model code used when the type has no model records. */
  fallbackModel: string;
  models: { id: string; name: string }[];
  accessoryOptions: string[];
  /** Accessory listings pick an item rather than a model. */
  isAccessory: boolean;
  /** `?variant=` of the address, preselects that model. */
  wanted?: string;
}

/** Quote, quote list and WhatsApp for one type, with a model choice when it has several. */
export default function VariantActions({ productId, productName, category, href, fallbackModel, models, accessoryOptions, isAccessory, wanted }: Props) {
  const [id, setId] = useState(() => {
    if (models.length === 1) return models[0].id;
    return (wanted && models.find((m) => toSlug(m.name) === toSlug(wanted))?.id) || "";
  });
  const selected = models.find((m) => m.id === id);
  const model = selected?.name || (models.length === 0 ? fallbackModel : "");
  const noun = isAccessory ? "item" : "model";

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
      {models.length > 1 && (
        <label className="flex flex-col gap-1 text-sm font-semibold text-foreground">
          Choose {isAccessory ? "an item" : "a model"}
          <select value={id} onChange={(e) => setId(e.target.value)} className="h-12 min-w-[12rem] rounded-md border border-input bg-background px-3 text-[15px] font-medium">
            <option value="">Not sure yet</option>
            {models.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </label>
      )}
      <QuoteButton productId={productId} productName={productName} model={model || undefined} category={category} className="btn-primary h-12 px-6 text-[15px]">
        Request a quote<span className="sr-only"> for {productName}</span>
      </QuoteButton>
      <AddToQuoteButton item={{ productId, productName, href, variantId: selected?.id, model: model || undefined, accessoryOptions }} />
      <a
        href={whatsappLink(`Hi, I'd like a quote for the ${productName}${model ? ` (${noun} ${model})` : ""}.`)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("whatsapp_click", { source: "product_page", product: productName, model })}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-border px-4 text-[15px] font-semibold text-foreground hover:border-foreground/30"
      >
        <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
      </a>
    </div>
  );
}
