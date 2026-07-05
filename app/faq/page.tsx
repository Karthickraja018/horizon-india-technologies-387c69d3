import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import AnimatedSection from "@/components/common/AnimatedSection";
import CTABand from "@/components/home/CTABand";

export const metadata: Metadata = {
  title: "FAQs | Horizon India Technologies",
  description:
    "Answers to common questions about material testing equipment, NABL calibration, servicing, and buying from Horizon India Technologies.",
};

const faqs = [
  {
    q: "What is NABL accreditation and why does it matter for calibration?",
    a: "NABL (National Accreditation Board for Testing and Calibration Laboratories) accreditation, aligned to ISO/IEC 17025, confirms that a calibration lab's processes, traceability, and measurement uncertainty are independently verified. Calibration certificates from an NABL-accredited lab are accepted by auditors, customers, and certification bodies without further verification.",
  },
  {
    q: "How do I choose between a digital, analogue, or touchscreen hardness tester?",
    a: "Analogue testers suit basic pass/fail checks on a budget. Digital models add direct numeric readouts and better repeatability for QA documentation. Touchscreen/motorized models add automated test cycles, statistics, and data export — useful for higher-throughput labs or ISO-audited environments. Share your test standard (ASTM/ISO/JIS) and daily sample volume and our engineers will recommend a configuration.",
  },
  {
    q: "Do you supply equipment outside Tamil Nadu?",
    a: "Yes. While our head office (Karur) and branch (Coimbatore) serve Tamil Nadu directly, we supply and support customers across South India. Contact us with your location for delivery and installation timelines.",
  },
  {
    q: "How often should testing equipment be calibrated?",
    a: "Most quality systems (ISO 9001, IATF 16949) require annual calibration, but high-usage or precision-critical equipment is often calibrated every 6 months. We can set up an AMC (Annual Maintenance Contract) with scheduled calibration reminders so you never miss an audit deadline.",
  },
  {
    q: "Can I get a demo before purchasing?",
    a: "Yes. Use the 'I prefer a product demo along with quotation' option on our contact form, or ask directly via WhatsApp/phone, and we will schedule a demo at your facility or our showroom.",
  },
  {
    q: "What industries do you primarily serve?",
    a: "Automotive components, foundries and castings, aerospace suppliers, general manufacturing, civil/construction material testing labs, and educational/research institutions.",
  },
  {
    q: "Do you provide spare parts and after-sales support?",
    a: "Yes. We stock common spare parts (indenters, anvils, load cells, and consumables) and offer AMC contracts covering servicing, spares, and calibration.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
};

export default function FAQPage() {
  return (
    <div className="bg-background min-h-screen pt-24 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="container mx-auto px-6 lg:px-12">
        <AnimatedSection>
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground mb-12">
            <Link href="/" className="hover:text-hero-accent transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-foreground">FAQ</span>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-16 max-w-3xl">
          <span className="eyebrow text-hero-accent block mb-4">Support</span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Common questions about our equipment, calibration services, and buying process. Can't find your answer? <Link href="/contact" className="text-hero-accent font-semibold hover:underline">Contact our engineers</Link>.
          </p>
        </AnimatedSection>

        <AnimatedSection className="max-w-3xl">
          <div className="divide-y divide-border border-t border-b border-border">
            {faqs.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex items-center justify-between cursor-pointer list-none font-semibold text-foreground text-base md:text-lg">
                  {f.q}
                  <ChevronRight className="w-4 h-4 shrink-0 text-hero-accent transition-transform group-open:rotate-90" />
                </summary>
                <p className="mt-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </AnimatedSection>
      </div>

      <div className="mt-24">
        <CTABand />
      </div>
    </div>
  );
}
