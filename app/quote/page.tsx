import PageHeader from "@/components/common/PageHeader";
import QuoteBasket from "@/components/quote/QuoteBasket";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Quote List",
  description: "Request one quotation for several instruments, models and accessories.",
  path: "/quote",
  noIndex: true,
});

export default function QuotePage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Quote list" }]}
        path="/quote"
        eyebrow="Quotation"
        title="Your quote list"
        lead="Set quantities and optional accessories for each model, then send one request. Our team replies with pricing and configuration options."
      />
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <QuoteBasket />
      </div>
    </>
  );
}
