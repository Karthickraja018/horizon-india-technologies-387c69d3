"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useQuoteBasket } from "@/providers/QuoteBasketContext";
import { useEnquiry } from "@/hooks/use-enquiry";
import { FormAlert, Honeypot, PrivacyNote, TextAreaField, TextField } from "@/components/forms/fields";
import EnquirySuccess from "@/components/forms/EnquirySuccess";

const emptyContact = { name: "", company: "", phone: "", email: "" };

/** The quote list: edit quantities and accessories, then send one quotation request for everything. */
export default function QuoteBasket() {
  const { lines, ready, update, remove, clear } = useQuoteBasket();
  const { status, failure, errors, message, reference, submit, reset } = useEnquiry();
  const [contact, setContact] = useState(emptyContact);
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");
  const [sentCount, setSentCount] = useState(0);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const items = lines.map((l) => ({
      productId: l.productId,
      productName: l.productName,
      model: l.model,
      quantity: l.quantity,
      accessories: l.accessories,
    }));
    const ok = await submit({ type: "quote", ...contact, message: notes, items, website });
    if (ok) {
      setSentCount(items.length);
      clear();
    }
  };

  if (status === "success") {
    return (
      <EnquirySuccess
        title={`Quotation request sent for ${sentCount} ${sentCount === 1 ? "product" : "products"}`}
        reference={reference}
        whatsappText="Hi, I sent a quotation request from my quote list on your website."
        onReset={() => {
          setNotes("");
          reset();
        }}
        resetLabel="Start a new list"
      />
    );
  }

  if (!ready) {
    return <div className="h-48 rounded-md border border-border bg-surface" aria-hidden />;
  }

  if (lines.length === 0) {
    return (
      <div className="rounded-md border border-dashed border-border bg-surface px-6 py-12 text-center">
        <p className="font-medium text-foreground">Your quote list is empty.</p>
        <p className="mx-auto mt-1 max-w-md text-sm text-muted-foreground">
          On any product page, choose a model and select “Add to quote list”. Add as many products as you need, then send
          one request.
        </p>
        <Link href="/products" className="btn-primary mt-6 h-11 px-6 text-sm">
          Browse the catalogue
        </Link>
      </div>
    );
  }

  const setC = (k: keyof typeof emptyContact) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setContact((c) => ({ ...c, [k]: e.target.value }));

  const whatsappText = [
    "Quotation request",
    ...lines.map((l, i) => `${i + 1}. ${l.productName}${l.model ? ` (${l.model})` : ""} x ${l.quantity}${l.accessories.length ? `; ${l.accessories.join(", ")}` : ""}`),
    `Name: ${contact.name}`,
    `Company: ${contact.company}`,
    `Phone: ${contact.phone}`,
    `E-mail: ${contact.email}`,
    notes,
  ].join("\n");

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-10 lg:grid-cols-12 lg:gap-14">
      <Honeypot value={website} onChange={setWebsite} />

      <section aria-labelledby="lines-title" className="lg:col-span-7">
        <div className="flex items-baseline justify-between gap-4 border-b border-border pb-3">
          <h2 id="lines-title" className="font-heading text-xl font-bold text-primary">
            {lines.length} {lines.length === 1 ? "product" : "products"}
          </h2>
          <button type="button" onClick={clear} className="rounded-sm text-sm font-medium text-muted-foreground hover:text-foreground">
            Clear list
          </button>
        </div>
        {errors.items && <p className="mt-3 text-sm font-medium text-destructive">{errors.items}</p>}

        <ul className="divide-y divide-border">
          {lines.map((l) => (
            <li key={l.key} className="py-5">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <Link href={l.href} className="font-semibold leading-snug text-foreground hover:text-primary hover:underline underline-offset-2">
                    {l.productName}
                  </Link>
                  {l.model && <p className="mt-0.5 text-sm text-muted-foreground">Model <span className="font-medium text-foreground">{l.model}</span></p>}
                </div>
                <button
                  type="button"
                  onClick={() => remove(l.key)}
                  aria-label={`Remove ${l.productName}${l.model ? ` ${l.model}` : ""} from the quote list`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-surface hover:text-foreground"
                >
                  <Trash2 className="h-4 w-4" aria-hidden />
                </button>
              </div>

              <div className="mt-3 flex items-center gap-3">
                <span id={`qty-${l.key}`} className="text-sm text-muted-foreground">
                  Quantity
                </span>
                <div role="group" aria-labelledby={`qty-${l.key}`} className="inline-flex items-center rounded-md border border-input">
                  <button
                    type="button"
                    onClick={() => update(l.key, { quantity: l.quantity - 1 })}
                    disabled={l.quantity <= 1}
                    aria-label="Decrease quantity"
                    className="flex h-10 w-10 items-center justify-center text-foreground disabled:opacity-40"
                  >
                    <Minus className="h-4 w-4" aria-hidden />
                  </button>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={999}
                    value={l.quantity}
                    onChange={(e) => update(l.key, { quantity: Number(e.target.value) })}
                    aria-label={`Quantity of ${l.productName}${l.model ? ` ${l.model}` : ""}`}
                    className="h-10 w-14 border-x border-input bg-background text-center text-[15px] font-semibold tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <button
                    type="button"
                    onClick={() => update(l.key, { quantity: l.quantity + 1 })}
                    aria-label="Increase quantity"
                    className="flex h-10 w-10 items-center justify-center text-foreground"
                  >
                    <Plus className="h-4 w-4" aria-hidden />
                  </button>
                </div>
              </div>

              {l.accessoryOptions.length > 0 && (
                <fieldset className="mt-4">
                  <legend className="text-sm text-muted-foreground">Optional accessories</legend>
                  <div className="mt-2 grid gap-x-6 gap-y-1 sm:grid-cols-2">
                    {l.accessoryOptions.map((a) => (
                      <label key={a} className="flex min-h-[36px] cursor-pointer items-center gap-2.5 text-sm text-foreground">
                        <input
                          type="checkbox"
                          checked={l.accessories.includes(a)}
                          onChange={(e) =>
                            update(l.key, {
                              accessories: e.target.checked ? [...l.accessories, a] : l.accessories.filter((x) => x !== a),
                            })
                          }
                          className="h-4 w-4 shrink-0 accent-[hsl(var(--primary))]"
                        />
                        {a}
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}
            </li>
          ))}
        </ul>
        <Link href="/products" className="mt-2 inline-flex text-sm font-semibold text-accent hover:text-accent-hover hover:underline underline-offset-2">
          Add more products
        </Link>
      </section>

      <section aria-labelledby="contact-title" className="flex flex-col gap-4 lg:col-span-5">
        <h2 id="contact-title" className="border-b border-border pb-3 font-heading text-xl font-bold text-primary">
          Your details
        </h2>
        <TextField label="Name" required autoComplete="name" value={contact.name} onChange={setC("name")} error={errors.name} />
        <TextField label="Company / institution" autoComplete="organization" value={contact.company} onChange={setC("company")} />
        <TextField label="Phone" required type="tel" autoComplete="tel" value={contact.phone} onChange={setC("phone")} error={errors.phone} />
        <TextField label="E-mail" required type="email" autoComplete="email" value={contact.email} onChange={setC("email")} error={errors.email} />
        <TextAreaField
          label="Requirements"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Test standards, sample materials, delivery location, timeline..."
          rows={4}
        />
        <FormAlert message={status === "error" ? message : ""} failure={failure} whatsappText={whatsappText} />
        <button type="submit" disabled={status === "submitting"} className="btn-primary h-12 w-full text-[15px] disabled:opacity-60">
          {status === "submitting" ? "Sending..." : "Request quotation"}
        </button>
        <PrivacyNote />
      </section>
    </form>
  );
}
