"use client";

import { forwardRef, useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { CONTACT, whatsappLink } from "@/lib/site";
import { trackEvent } from "@/lib/gtag";

const control =
  "w-full rounded-md border bg-background px-3.5 text-[15px] text-foreground placeholder:text-muted-foreground/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:border-ring disabled:opacity-60";

interface FieldShellProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  children: ReactNode;
}

function FieldShell({ id, label, required, hint, error, className, children }: FieldShellProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
        {required ? (
          <span className="text-destructive" aria-hidden>
            {" "}*
          </span>
        ) : (
          <span className="font-normal text-muted-foreground"> (optional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

function describedBy(id: string, hint?: string, error?: string) {
  return [error && `${id}-error`, hint && !error && `${id}-hint`].filter(Boolean).join(" ") || undefined;
}

type InputProps = InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; error?: string; wrapperClassName?: string };

export const TextField = forwardRef<HTMLInputElement, InputProps>(function TextField(
  { label, hint, error, required, wrapperClassName, className, id: idProp, ...rest },
  ref,
) {
  const auto = useId();
  const id = idProp || auto;
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={wrapperClassName}>
      <input
        ref={ref}
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(control, "h-11", error ? "border-destructive" : "border-input", className)}
        {...rest}
      />
    </FieldShell>
  );
});

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; hint?: string; error?: string; wrapperClassName?: string };

export function TextAreaField({ label, hint, error, required, wrapperClassName, className, id: idProp, ...rest }: TextareaProps) {
  const auto = useId();
  const id = idProp || auto;
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={wrapperClassName}>
      <textarea
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(control, "min-h-[112px] py-2.5 resize-y", error ? "border-destructive" : "border-input", className)}
        {...rest}
      />
    </FieldShell>
  );
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & { label: string; hint?: string; error?: string; wrapperClassName?: string };

export function SelectField({ label, hint, error, required, wrapperClassName, className, id: idProp, children, ...rest }: SelectProps) {
  const auto = useId();
  const id = idProp || auto;
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error} className={wrapperClassName}>
      <select
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(control, "h-11", error ? "border-destructive" : "border-input", className)}
        {...rest}
      >
        {children}
      </select>
    </FieldShell>
  );
}

/** Off-screen field that only bots fill in. Not focusable and hidden from assistive tech. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}

/**
 * Live region for submission errors. When the enquiry did not reach us (server or network
 * failure), it offers to send the same details on WhatsApp, or to call, so nothing typed is lost.
 */
export function FormAlert({
  message,
  failure,
  whatsappText,
}: {
  message: string;
  failure?: "validation" | "delivery" | null;
  /** Pre-filled WhatsApp message with what the visitor typed. */
  whatsappText?: string;
}) {
  if (!message) return null;
  const delivery = failure === "delivery";
  return (
    <div role="alert" className="rounded-md border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm">
      <p className="font-semibold text-destructive">{message}</p>
      {delivery && (
        <p className="mt-1 text-foreground">
          Try again, or{" "}
          {whatsappText && (
            <>
              <a
                href={whatsappLink(whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { source: "form_error" })}
                className="font-semibold text-accent underline underline-offset-2"
              >
                send these details on WhatsApp
              </a>{" "}
              or{" "}
            </>
          )}
          call{" "}
          <a href={CONTACT.phoneHref} className="font-semibold text-accent underline underline-offset-2">
            {CONTACT.phoneDisplay}
          </a>
          .
        </p>
      )}
    </div>
  );
}

/** Short data-handling notice under every enquiry form. */
export function PrivacyNote() {
  return (
    <p className="text-xs leading-relaxed text-muted-foreground">
      We use these details only to respond to your enquiry.{" "}
      <Link href="/privacy" className="font-medium text-foreground underline underline-offset-2">
        How we handle enquiry data
      </Link>
    </p>
  );
}
