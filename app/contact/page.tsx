import { Suspense } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageHeader from "@/components/common/PageHeader";
import ContactForm from "@/components/forms/ContactForm";
import { pageMetadata } from "@/lib/seo";
import { CONTACT, OFFICES, whatsappLink } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Sales, Service & Calibration",
  description:
    "Contact Horizon India Technologies in Karur and Coimbatore for testing equipment quotations, calibration, service and technical consultation.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Contact" }]}
        path="/contact"
        eyebrow="Contact"
        title="Tell us what you need to test or measure"
        lead="Send a quotation, service or consultation request, or reach our Karur and Coimbatore offices directly."
      />

      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <section aria-labelledby="form-title" className="lg:col-span-7">
            <h2 id="form-title" className="font-heading text-2xl font-bold text-primary mb-6">
              Send an enquiry
            </h2>
            <Suspense fallback={<div className="h-[560px] rounded-lg border border-border bg-surface" />}>
              <ContactForm />
            </Suspense>
          </section>

          <aside aria-labelledby="direct-title" className="lg:col-span-5 flex flex-col gap-6">
            <section className="rounded-lg border border-border p-6">
              <h2 id="direct-title" className="font-heading text-lg font-bold text-primary">
                Direct contact
              </h2>
              <ul className="mt-4 flex flex-col gap-4 text-[15px]">
                <li>
                  <a href={CONTACT.phoneHref} className="group flex items-start gap-3 text-foreground">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                    <span>
                      <span className="block text-sm text-muted-foreground">Phone</span>
                      <span className="font-semibold group-hover:underline">{CONTACT.phoneDisplay}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${CONTACT.email}`} className="group flex items-start gap-3 text-foreground">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                    <span className="min-w-0">
                      <span className="block text-sm text-muted-foreground">E-mail</span>
                      <span className="font-semibold break-all group-hover:underline">{CONTACT.email}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappLink("Hi, I have an enquiry about your testing equipment.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3 text-foreground"
                  >
                    <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                    <span>
                      <span className="block text-sm text-muted-foreground">WhatsApp</span>
                      <span className="font-semibold group-hover:underline">Message us on WhatsApp</span>
                    </span>
                  </a>
                </li>
              </ul>
            </section>

            <section aria-labelledby="offices-title" className="rounded-lg border border-border p-6">
              <h2 id="offices-title" className="font-heading text-lg font-bold text-primary">
                Offices
              </h2>
              <ul className="mt-4 flex flex-col gap-5">
                {OFFICES.map((o) => (
                  <li key={o.name} className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                    <address className="not-italic text-[15px] leading-relaxed text-muted-foreground">
                      <span className="block font-semibold text-foreground">{o.name}</span>
                      {o.street}, {o.locality} {o.postalCode}, {o.region}
                    </address>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="hours-title" className="rounded-lg border border-border p-6">
              <h2 id="hours-title" className="flex items-center gap-2 font-heading text-lg font-bold text-primary">
                <Clock className="h-5 w-5 text-accent" aria-hidden /> Business hours
              </h2>
              <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-[15px]">
                <dt className="text-muted-foreground">Monday to Saturday</dt>
                <dd className="font-semibold text-foreground">9:00 am to 6:00 pm</dd>
                <dt className="text-muted-foreground">Sunday</dt>
                <dd className="font-semibold text-foreground">Closed</dd>
              </dl>
            </section>
          </aside>
        </div>
      </div>
    </>
  );
}
