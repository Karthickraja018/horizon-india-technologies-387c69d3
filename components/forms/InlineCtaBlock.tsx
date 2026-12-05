import ConsultButton from "@/components/forms/ConsultButton";
import { CONTACT } from "@/lib/site";

interface InlineCtaBlockProps {
  title: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
}

export default function InlineCtaBlock({ title, description, primaryCta, secondaryCta }: InlineCtaBlockProps) {
  return (
    <div className="rounded-lg border border-border bg-surface p-6 md:p-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-heading text-xl md:text-2xl font-bold leading-tight text-primary">{title}</h2>
          <p className="mt-2 text-[15px] text-muted-foreground">{description}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
          <ConsultButton className="btn-primary h-11 px-5 text-sm">{primaryCta}</ConsultButton>
          <a href={CONTACT.phoneHref} className="btn-outline h-11 px-5 text-sm">
            {secondaryCta}
          </a>
        </div>
      </div>
    </div>
  );
}
