import type { CatalogueItem } from "@/lib/catalogue";

/**
 * Industry groups, matched against each product's own "Applications" text in the CMS.
 * A group is only shown when the data puts at least `MIN_PRODUCTS` instruments in it, so the
 * site never claims an industry the catalogue does not support.
 */
export interface Industry {
  slug: string;
  name: string;
  summary: string;
  pattern: RegExp;
}

export const INDUSTRIES: Industry[] = [
  {
    slug: "foundries-forging",
    name: "Foundries & forging",
    summary: "Hardness, impact and microstructure checks on castings and forgings.",
    pattern: /foundr|forg|casting/i,
  },
  {
    slug: "production-quality-control",
    name: "Production quality control",
    summary: "Incoming, in-process and final inspection on the shop floor.",
    pattern: /quality control|inspection|production/i,
  },
  {
    slug: "testing-laboratories",
    name: "Testing & metallurgical labs",
    summary: "Mechanical testing and metallography to recognised standards.",
    pattern: /laborator|\blabs?\b/i,
  },
  {
    slug: "education-research",
    name: "Education & research",
    summary: "Teaching labs in engineering colleges and research institutes.",
    pattern: /educat|college|research|institut|universit/i,
  },
  {
    slug: "electronics",
    name: "Electronics assembly",
    summary: "Magnified inspection of boards, solder joints and components.",
    pattern: /electronic|pcb|solder/i,
  },
  {
    slug: "life-sciences",
    name: "Life sciences & pathology",
    summary: "Digital microscopy and whole-slide scanning.",
    pattern: /patholog|biolog|medical|life science|clinical/i,
  },
  {
    slug: "paint-coatings",
    name: "Paint, plating & coatings",
    summary: "Scratch hardness, cupping and micro-hardness of surface layers.",
    pattern: /paint|coating|plating/i,
  },
];

export const MIN_PRODUCTS = 2;

export function inIndustry(item: CatalogueItem, industry: Industry): boolean {
  return !item.isAccessory && item.applications.some((a) => industry.pattern.test(a));
}

export function industryBySlug(slug?: string | null): Industry | undefined {
  return slug ? INDUSTRIES.find((i) => i.slug === slug) : undefined;
}

/** Industries the catalogue supports, with how many instruments each covers. */
export function industriesWithCounts(items: CatalogueItem[]): (Industry & { count: number })[] {
  return INDUSTRIES.map((i) => ({ ...i, count: items.filter((p) => inIndustry(p, i)).length })).filter(
    (i) => i.count >= MIN_PRODUCTS,
  );
}

export interface IndustryShowcase extends Industry {
  /** Photos of up to three instruments used in this industry, distinct across the list where possible. */
  photos: { src: string; name: string }[];
}

/**
 * Industries for the home page: each with photos of the instruments the catalogue lists for it.
 * Instruments are spread across industries (an instrument already shown for one industry is
 * used again only when an industry would otherwise have fewer than three photos).
 */
export function industryShowcase(items: CatalogueItem[], photosPer = 3): IndustryShowcase[] {
  const shown = new Set<string>();
  return industriesWithCounts(items).map(({ count: _count, ...industry }) => {
    const matches = items.filter((p) => inIndustry(p, industry) && p.image);
    const fresh = matches.filter((p) => !shown.has(p.id));
    const picks = [...fresh, ...matches.filter((p) => shown.has(p.id))].slice(0, photosPer);
    picks.forEach((p) => shown.add(p.id));
    return { ...industry, photos: picks.map((p) => ({ src: p.image as string, name: p.name })) };
  });
}
