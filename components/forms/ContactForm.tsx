"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { useEnquiry } from "@/hooks/use-enquiry";
import { FormAlert, Honeypot, TextAreaField, TextField } from "@/components/forms/fields";
import EnquirySuccess from "@/components/forms/EnquirySuccess";
import { ENQUIRY_TYPES, type EnquiryType } from "@/lib/enquiry";
import { cn } from "@/lib/utils";

const OPTIONS: EnquiryType[] = ["quote", "service", "consultation", "general"];

const empty = { name: "", company: "", phone: "", email: "", message: "" };

/** General contact form. `?type=service` (etc.) preselects the enquiry type, e.g. from the services page. */
export default function ContactForm() {
  const params = useSearchParams();
  const initial = params.get("type") as EnquiryType | null;
  const [type, setType] = useState<EnquiryType>(initial && OPTIONS.includes(initial) ? initial : "quote");
  const [form, setForm] = useState(empty);
  const [wantsDemo, setWantsDemo] = useState(false);
  const [website, setWebsite] = useState("");
  const { status, errors, message, submit, reset } = useEnquiry();

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await submit({ type, ...form, wantsDemo: type === "quote" && wantsDemo, website });
  };

  if (status === "success") {
    return (
      <EnquirySuccess
        whatsappText={`Hi, I sent a ${ENQUIRY_TYPES[type].toLowerCase()} on your website. Name: ${form.name}.`}
        onReset={() => {
          setForm(empty);
          setWantsDemo(false);
          reset();
        }}
      />
    );
  }

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));
  const messageRequired = type !== "quote";

  return (
    <form onSubmit={onSubmit} noValidate className="relative flex flex-col gap-6">
      <Honeypot value={website} onChange={setWebsite} />

      <fieldset>
        <legend className="text-sm font-medium text-foreground mb-2">What do you need?</legend>
        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          {OPTIONS.map((o) => (
            <label
              key={o}
              className={cn(
                "flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-md border px-3.5 text-sm font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                type === o ? "border-primary bg-primary/[0.04] text-foreground" : "border-input text-foreground hover:border-primary/40",
              )}
            >
              <input
                type="radio"
                name="enquiryType"
                value={o}
                checked={type === o}
                onChange={() => setType(o)}
                className="h-4 w-4 accent-[hsl(var(--primary))]"
              />
              {ENQUIRY_TYPES[o]}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Name" required autoComplete="name" value={form.name} onChange={set("name")} error={errors.name} />
        <TextField label="Company / institution" autoComplete="organization" value={form.company} onChange={set("company")} />
        <TextField label="Phone" required type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} error={errors.phone} />
        <TextField label="E-mail" required type="email" autoComplete="email" value={form.email} onChange={set("email")} error={errors.email} />
      </div>

      <TextAreaField
        label={type === "service" ? "Equipment and fault" : "Message"}
        required={messageRequired}
        value={form.message}
        onChange={set("message")}
        error={errors.message}
        rows={5}
        placeholder={
          type === "service"
            ? "Make, model and what is going wrong..."
            : "The equipment, test standard or sample you are working with..."
        }
      />

      {type === "quote" && (
        <label className="flex items-center gap-3 text-sm text-foreground">
          <input type="checkbox" checked={wantsDemo} onChange={(e) => setWantsDemo(e.target.checked)} className="h-4 w-4 accent-[hsl(var(--primary))]" />
          I would like a product demonstration with the quotation
        </label>
      )}

      <FormAlert message={status === "error" ? message : ""} />

      <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">We use these details only to respond to your enquiry.</p>
        <button type="submit" disabled={status === "submitting"} className="btn-primary h-12 px-8 text-[15px] disabled:opacity-60">
          {status === "submitting" ? "Sending..." : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}
