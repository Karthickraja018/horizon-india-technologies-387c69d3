import { Phone } from "lucide-react";
import ConsultButton from "@/components/forms/ConsultButton";
import { CONTACT } from "@/lib/site";

export default function CTABand({
  title = "Not sure which machine fits your test?",
  body = "Tell us the standard, the sample and the volume. An engineer will recommend a configuration and send a quotation.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="bg-primary">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-12 md:py-16 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 id="cta-title" className="font-heading text-2xl md:text-3xl font-bold leading-tight text-primary-foreground">
            {title}
          </h2>
          <p className="mt-3 text-base text-primary-foreground/80">{body}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <ConsultButton className="inline-flex h-12 items-center justify-center rounded-md bg-background px-6 text-[15px] font-semibold text-primary hover:bg-background/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background focus-visible:ring-offset-2 focus-visible:ring-offset-primary">
            Talk to an engineer
          </ConsultButton>
          <a
            href={CONTACT.phoneHref}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-primary-foreground/30 px-6 text-[15px] font-semibold text-primary-foreground hover:bg-primary-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background"
          >
            <Phone className="h-4 w-4" aria-hidden /> {CONTACT.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
