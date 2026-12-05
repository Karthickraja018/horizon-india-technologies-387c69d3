import Link from "next/link";
import PageHeader from "@/components/common/PageHeader";
import CalibrationForm from "@/components/forms/CalibrationForm";
import { pageMetadata } from "@/lib/seo";
import { CONTACT } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Calibration Services in Chennai, Coimbatore & Tamil Nadu",
  description:
    "Request calibration of hardness testers, universal testing machines, impact testers and measuring instruments in Chennai, Coimbatore, Karur and across Tamil Nadu.",
  path: "/services/calibration-services-chennai",
});

/**
 * Scope rows carried over from the previous page. Turnaround times and accreditation /
 * witnessing claims were removed pending owner verification (see docs/website-audit.md).
 */
const SCOPE = [
  { equipment: "Hardness testers", standard: "ASTM E18 / IS 1586" },
  { equipment: "Universal testing machines", standard: "ASTM E4" },
  { equipment: "Impact testing machines", standard: "ASTM E23 / IS 1757" },
  { equipment: "Metrology instruments", standard: "Traceable to national standards" },
];

const STEPS = [
  { title: "Send equipment details", body: "Type, make, model, serial number and where it is installed." },
  { title: "Scope confirmed", body: "We confirm the scales or ranges, reference method, schedule and quotation in writing." },
  { title: "Calibration", body: "Carried out at your site or ours, depending on the equipment." },
  { title: "Report issued", body: "You receive the calibration report for your quality records." },
];

export default function CalibrationServicesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Services", href: "/services" }, { name: "Calibration" }]}
        path="/services/calibration-services-chennai"
        eyebrow="Calibration services"
        title="Calibration of testing and measuring equipment in Tamil Nadu"
        lead="For hardness testers, universal testing machines, impact testers and measuring instruments in Chennai, Coimbatore, Karur and surrounding industrial areas."
      />

      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 flex flex-col gap-12">
            <section aria-labelledby="scope-title">
              <h2 id="scope-title" className="font-heading text-2xl font-bold text-primary">
                Scope
              </h2>
              <div className="mt-5 overflow-x-auto rounded-lg border border-border">
                <table className="w-full text-left text-[15px]">
                  <caption className="sr-only">Equipment we calibrate and the reference standard</caption>
                  <thead className="bg-surface text-sm">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                        Equipment
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold text-foreground">
                        Reference standard
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {SCOPE.map((r) => (
                      <tr key={r.equipment}>
                        <th scope="row" className="px-4 py-3 font-medium text-foreground">
                          {r.equipment}
                        </th>
                        <td className="px-4 py-3 text-muted-foreground">{r.standard}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                The exact scope and certificate type for your instrument are confirmed before work starts.
              </p>
            </section>

            <section aria-labelledby="process-title">
              <h2 id="process-title" className="font-heading text-2xl font-bold text-primary">
                How it works
              </h2>
              <ol className="mt-5 flex flex-col">
                {STEPS.map((s, i) => (
                  <li key={s.title} className="grid grid-cols-[2rem_1fr] gap-3 border-t border-border py-4 first:border-t-0 first:pt-0">
                    <span className="font-heading text-lg font-bold tabular-nums text-accent">{i + 1}</span>
                    <div>
                      <h3 className="text-base font-semibold text-foreground">{s.title}</h3>
                      <p className="mt-0.5 text-[15px] text-muted-foreground">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <p className="text-[15px] text-muted-foreground">
              Need a repair or annual maintenance instead? See{" "}
              <Link href="/services" className="font-semibold text-accent underline underline-offset-2 hover:text-accent-hover">
                all services
              </Link>{" "}
              or call{" "}
              <a href={CONTACT.phoneHref} className="font-semibold text-foreground underline underline-offset-2">
                {CONTACT.phoneDisplay}
              </a>
              .
            </p>
          </div>

          <section aria-labelledby="request-title" className="lg:col-span-7">
            <div className="rounded-lg border border-border p-5 sm:p-8">
              <h2 id="request-title" className="font-heading text-2xl font-bold text-primary">
                Request a calibration
              </h2>
              <p className="mt-1.5 mb-8 text-[15px] text-muted-foreground">
                We reply with a scope confirmation and quotation.
              </p>
              <CalibrationForm equipmentTypes={SCOPE.map((s) => s.equipment)} />
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
