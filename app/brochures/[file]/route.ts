import { getProducts } from "@/lib/api";
import { buildBrochure } from "@/lib/brochure";
import { buildRanges } from "@/lib/ranges";

/** /brochures/<range or product slug>.pdf, generated at build time. */
export const dynamic = "force-static";
export const dynamicParams = false;

async function brochures() {
  const products = await getProducts();
  return [
    ...buildRanges(products).map((r) => ({ file: `${r.slug}.pdf`, title: r.name, products: r.products })),
    ...products.map((p) => ({ file: `${p.slug}.pdf`, title: p.name, products: [p] })),
  ];
}

export async function generateStaticParams() {
  return (await brochures()).map(({ file }) => ({ file }));
}

export async function GET(_request: Request, { params }: { params: { file: string } }) {
  const brochure = (await brochures()).find((b) => b.file === params.file);
  if (!brochure) return new Response("Not found", { status: 404 });
  const bytes = await buildBrochure(brochure.title, brochure.products);
  return new Response(Buffer.from(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="horizon-${brochure.file}"`,
    },
  });
}
