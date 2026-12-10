import { CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { CONTACT, whatsappLink } from "@/lib/site";

/** Shown in place of a form once the enquiry is saved. Focus moves here so screen readers announce it. */
export default function EnquirySuccess({
  title = "Enquiry received",
  reference,
  whatsappText,
  onReset,
  resetLabel = "Send another enquiry",
}: {
  title?: string;
  /** Reference given to the visitor (quote it when calling), e.g. HIT-241210-K7QD. */
  reference?: string;
  /** Message pre-filled if the visitor also wants to follow up on WhatsApp. */
  whatsappText: string;
  onReset?: () => void;
  resetLabel?: string;
}) {
  return (
    <div
      role="status"
      tabIndex={-1}
      ref={(el) => el?.focus()}
      className="flex flex-col items-start gap-4 rounded-lg border border-border bg-surface p-6 focus:outline-none"
    >
      <CheckCircle2 className="h-8 w-8 text-success" aria-hidden />
      <div>
        <h3 className="font-heading text-xl font-bold text-primary">{title}</h3>
        {reference && (
          <p className="mt-1.5 text-[15px] text-foreground">
            Reference <span className="font-mono font-semibold tracking-wide">{reference}</span>
            <span className="text-muted-foreground">. Quote it when you contact us about this enquiry.</span>
          </p>
        )}
        <p className="mt-1.5 text-sm text-muted-foreground">
          Our team will reply by phone or e-mail. For anything urgent, call{" "}
          <a href={CONTACT.phoneHref} className="font-semibold text-foreground underline underline-offset-2">
            {CONTACT.phoneDisplay}
          </a>
          .
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <a
          href={whatsappLink(reference ? `${whatsappText} Reference ${reference}.` : whatsappText)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-background px-4 text-sm font-semibold text-foreground hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <MessageCircle className="h-4 w-4" aria-hidden /> Follow up on WhatsApp
        </a>
        <a
          href={CONTACT.phoneHref}
          className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-background px-4 text-sm font-semibold text-foreground hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Phone className="h-4 w-4" aria-hidden /> Call
        </a>
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex h-11 items-center px-2 text-sm font-semibold text-accent hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          >
            {resetLabel}
          </button>
        )}
      </div>
    </div>
  );
}
