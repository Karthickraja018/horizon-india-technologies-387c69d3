import Link from "next/link";
import PageHeader from "@/components/common/PageHeader";
import { pageMetadata } from "@/lib/seo";
import { CONTACT, SITE_NAME } from "@/lib/site";
import { GA_MEASUREMENT_ID } from "@/lib/gtag";

export const metadata = pageMetadata({
  title: "Privacy and Enquiry Data",
  description: `How ${SITE_NAME} handles the details you send through enquiry, quotation and calibration forms.`,
  path: "/privacy",
});

/**
 * Describes what this website actually does with visitor data. Keep it in step with the code:
 * forms post to /api/enquiry, which stores a lead in the CMS; the quote list and comparison
 * selections stay in the browser; analytics loads only when NEXT_PUBLIC_GA_ID is set.
 */
export default function PrivacyPage() {
  const analytics = Boolean(GA_MEASUREMENT_ID);

  return (
    <>
      <PageHeader
        crumbs={[{ name: "Privacy" }]}
        path="/privacy"
        eyebrow="Privacy"
        title="How we handle your enquiry data"
        lead="What we collect when you contact us through this website, why, and how to ask us to change or delete it."
      />
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="max-w-3xl space-y-10 text-[15px] leading-relaxed text-foreground [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-primary [&_h2]:mb-3 [&_li]:ml-5 [&_li]:list-disc [&_li]:mt-1.5">
          <section>
            <h2>What we collect</h2>
            <p>When you send a quotation, calibration, service or contact enquiry, we receive:</p>
            <ul>
              <li>your name, phone number and e-mail address, and your company if you give it;</li>
              <li>what you asked about: products, models, quantities and accessories, equipment details for calibration, and your message;</li>
              <li>the page of this website you sent the enquiry from.</li>
            </ul>
            <p className="mt-3">We do not ask for payment details, and the forms do not collect anything you do not type or select.</p>
          </section>

          <section>
            <h2>Why we use it</h2>
            <p>
              Only to answer your enquiry: to prepare a quotation, schedule calibration or service, and contact you about it by
              phone, e-mail or WhatsApp. We do not sell your details or add you to marketing lists.
            </p>
          </section>

          <section>
            <h2>Where it is kept</h2>
            <p>
              Enquiries are stored in this website&rsquo;s content management system, which only our staff can sign in to, and
              may be sent to our business e-mail so we can respond quickly. The services that host this website and its
              database process the data on our behalf.
            </p>
          </section>

          <section>
            <h2>Kept in your browser</h2>
            <p>
              Your quote list and the products you pick for comparison are saved in your own browser, not sent to us, until you
              submit a quotation request. You can clear them at any time from the quote list and the comparison bar, or by
              clearing your browser&rsquo;s site data.
            </p>
          </section>

          {analytics && (
            <section>
              <h2>Website analytics</h2>
              <p>
                We use Google Analytics to understand which pages are useful, for example how often quotation forms are
                opened and sent. It records pages viewed and actions such as these, not the contents of the forms.
              </p>
            </section>
          )}

          <section>
            <h2>Your choices</h2>
            <p>
              To see, correct or delete the details you sent us, e-mail{" "}
              <a href={`mailto:${CONTACT.email}`} className="font-semibold underline underline-offset-2">
                {CONTACT.email}
              </a>{" "}
              or call{" "}
              <a href={CONTACT.phoneHref} className="font-semibold underline underline-offset-2">
                {CONTACT.phoneDisplay}
              </a>
              . If you prefer not to use the forms, you can reach us by phone or WhatsApp instead; see{" "}
              <Link href="/contact" className="font-semibold underline underline-offset-2">
                Contact
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
