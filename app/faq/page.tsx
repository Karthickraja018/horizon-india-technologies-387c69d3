import Link from "next/link";
import { ChevronDown } from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import CTABand from "@/components/home/CTABand";
import JsonLd from "@/components/common/JsonLd";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers on choosing material testing equipment, calibration intervals, demonstrations, delivery and after-sales support from Horizon India Technologies.",
  path: "/faq",
});

const faqs = [
  {
    q: "How do I choose between an analogue, digital or computerised hardness tester?",
    a: "Analogue testers suit routine checks on a budget. Digital models give a direct numeric reading and better repeatability for quality records. Computerised and motorised models add automatic test cycles, image measurement, statistics and data export, which help higher-volume laboratories. Tell us your test standard, sample size and daily volume and we will recommend a configuration.",
  },
  {
    q: "Can you confirm that a machine meets the standard I test to?",
    a: "Yes. Tell us the standard (for example ASTM E10 or IS 1500 for Brinell testing) and we will confirm it against the manufacturer's documentation and state it in your quotation.",
  },
  {
    q: "Do you supply equipment outside Tamil Nadu?",
    a: "Our offices are in Karur and Coimbatore. Contact us with your location and we will confirm delivery, installation and support arrangements.",
  },
  {
    q: "How often should testing equipment be calibrated?",
    a: "The interval is set by your quality system, the equipment manufacturer and how heavily the instrument is used; many laboratories calibrate annually and check daily with reference test blocks. We can schedule calibration so certificates are in place before your audits.",
  },
  {
    q: "Can I see a demonstration before buying?",
    a: "Yes. Tick the demonstration option on the contact form, or ask by phone or WhatsApp, and we will arrange one.",
  },
  {
    q: "Do you provide spare parts and after-sales support?",
    a: "Yes. We supply spares and accessories for the equipment we sell and offer maintenance contracts covering servicing and calibration.",
  },
];

export default function FAQPage() {
  const structured = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <JsonLd data={structured} />
      <PageHeader
        crumbs={[{ name: "FAQ" }]}
        path="/faq"
        eyebrow="Support"
        title="Frequently asked questions"
        lead={
          <>
            About our equipment, calibration and buying process. Can&apos;t find your answer?{" "}
            <Link href="/contact" className="font-semibold text-accent underline underline-offset-2 hover:text-accent-hover">
              Contact our engineers
            </Link>
            .
          </>
        }
      />
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="max-w-3xl divide-y divide-border border-y border-border">
          {faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-semibold text-foreground md:text-lg [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="pb-5 text-[15px] leading-relaxed text-muted-foreground md:text-base">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <CTABand />
    </>
  );
}
