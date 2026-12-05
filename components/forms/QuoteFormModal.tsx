"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useQuoteModal } from "@/providers/QuoteModalContext";
import { useEnquiry } from "@/hooks/use-enquiry";
import { FormAlert, Honeypot, PrivacyNote, SelectField, TextAreaField, TextField } from "@/components/forms/fields";
import EnquirySuccess from "@/components/forms/EnquirySuccess";
import type { Category } from "@/types";

const INDUSTRIES = [
  "Automotive components",
  "Foundry & forging",
  "Aerospace & defence",
  "General manufacturing",
  "Testing laboratory",
  "Education & research",
  "Other",
];

const emptyContact = { name: "", company: "", phone: "", email: "" };

/**
 * The site-wide quotation / consultation form. Opened from any "Request a quote" button;
 * a product page passes the product, model and category so the lead arrives with context.
 */
export default function QuoteFormModal({ categories = [] }: { categories?: Category[] }) {
  const { isOpen, closeQuoteModal, prefill, returnFocus } = useQuoteModal();
  const { status, failure, errors, message, reference, submit, reset } = useEnquiry();

  const [category, setCategory] = useState("");
  const [product, setProduct] = useState("");
  const [industry, setIndustry] = useState("");
  const [quantity, setQuantity] = useState("");
  const [notes, setNotes] = useState("");
  const [contact, setContact] = useState(emptyContact);
  const [website, setWebsite] = useState("");

  const hasProduct = Boolean(prefill?.productName);
  const type = prefill?.type ?? "quote";

  // Each opening starts a fresh form with the caller's context.
  useEffect(() => {
    if (!isOpen) return;
    reset();
    setCategory(prefill?.category ?? "");
    setProduct(prefill?.productName ? [prefill.productName, prefill.model && `(${prefill.model})`].filter(Boolean).join(" ") : "");
    setIndustry("");
    setQuantity("");
    setNotes("");
    setWebsite("");
  }, [isOpen, prefill, reset]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await submit({
      type,
      ...contact,
      industry,
      quantity,
      message: [hasProduct ? "" : product && `Product of interest: ${product}`, notes].filter(Boolean).join("\n"),
      product: {
        id: prefill?.productId,
        name: prefill?.productName,
        model: prefill?.model,
        category: category || prefill?.category,
      },
      website,
    });
  };

  const title = type === "consultation" ? "Talk to an engineer" : hasProduct ? "Request a quotation" : "Request a quote";
  const set = (k: keyof typeof emptyContact) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setContact((c) => ({ ...c, [k]: e.target.value }));

  return (
    <Dialog open={isOpen} onOpenChange={(open) => (open ? undefined : closeQuoteModal())}>
      <DialogContent
        onCloseAutoFocus={(e) => {
          const el = returnFocus.current;
          if (el && el.isConnected) {
            e.preventDefault();
            el.focus();
          }
        }}
        className="z-[60] w-full max-w-xl max-h-[92vh] overflow-y-auto border-border !top-auto !bottom-0 !translate-y-0 !rounded-b-none !rounded-t-xl sm:!top-[50%] sm:!bottom-auto sm:!translate-y-[-50%] sm:!rounded-lg">
        <DialogHeader className="pr-10 text-left">
          <DialogTitle className="font-heading text-xl font-bold text-primary">{title}</DialogTitle>
          <DialogDescription>
            {hasProduct
              ? "Tell us about your application and our engineers will send pricing and configuration options."
              : "Share what you need to test or measure. We will recommend a configuration and send a quotation."}
          </DialogDescription>
        </DialogHeader>

        {status === "success" ? (
          <EnquirySuccess
            reference={reference}
            whatsappText={`Hi, I just sent a ${type === "consultation" ? "consultation" : "quotation"} request${product ? ` for ${product}` : ""} on your website.`}
            onReset={closeQuoteModal}
            resetLabel="Close"
          />
        ) : (
          <form onSubmit={onSubmit} noValidate className="relative flex flex-col gap-4">
            <Honeypot value={website} onChange={setWebsite} />

            {hasProduct ? (
              <div className="rounded-md border border-border bg-surface px-4 py-3">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Product</p>
                <p className="mt-0.5 font-semibold text-foreground">{prefill?.productName}</p>
                {prefill?.model && <p className="text-sm text-muted-foreground">Model {prefill.model}</p>}
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                <SelectField label="Equipment category" value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="">Not sure yet</option>
                  {categories.map((c) => (
                    <option key={c.slug} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </SelectField>
                <TextField
                  label="Product or model"
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  placeholder="e.g. TKB-3000"
                  autoComplete="off"
                />
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-[1fr_8rem]">
              <SelectField label="Industry" value={industry} onChange={(e) => setIndustry(e.target.value)}>
                <option value="">Select</option>
                {INDUSTRIES.map((i) => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
              </SelectField>
              <TextField label="Quantity" inputMode="numeric" value={quantity} onChange={(e) => setQuantity(e.target.value.replace(/[^\d]/g, ""))} />
            </div>

            <TextAreaField
              label="Requirement"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Test standard, sample material and size, daily volume..."
              rows={3}
            />

            <fieldset className="grid gap-4 sm:grid-cols-2 border-t border-border pt-4">
              <legend className="sr-only">Your contact details</legend>
              <TextField label="Name" required autoComplete="name" value={contact.name} onChange={set("name")} error={errors.name} />
              <TextField label="Company / institution" autoComplete="organization" value={contact.company} onChange={set("company")} />
              <TextField label="Phone" required type="tel" autoComplete="tel" value={contact.phone} onChange={set("phone")} error={errors.phone} />
              <TextField label="E-mail" required type="email" autoComplete="email" value={contact.email} onChange={set("email")} error={errors.email} />
            </fieldset>

            <FormAlert
              message={status === "error" ? message : ""}
              failure={failure}
              whatsappText={`Quotation request
Product: ${product || prefill?.productName || ""}
Quantity: ${quantity}
Industry: ${industry}
Name: ${contact.name}
Company: ${contact.company}
Phone: ${contact.phone}
E-mail: ${contact.email}

${notes}`}
            />

            <button type="submit" disabled={status === "submitting"} className="btn-primary h-12 w-full text-[15px] disabled:opacity-60">
              {status === "submitting" ? "Sending..." : type === "consultation" ? "Send request" : "Request quotation"}
            </button>
            <PrivacyNote />
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
