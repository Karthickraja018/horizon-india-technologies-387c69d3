/**
 * Manufacturers whose equipment Horizon India Technologies supplies.
 *
 * This is the single list behind the home-page logo strip, /manufacturers, the footer and the
 * catalogue brand filter. Descriptions only state what the manufacturer's own website says.
 *
 * Deliberately not claimed: "authorised dealer" or "distributor" status (not verified).
 * `website` is the manufacturer's public site, shown as an outbound link on its page.
 */
export interface Manufacturer {
  slug: string;
  /** Name shown on cards and headings. */
  name: string;
  /** Longer form, shown under the name when it differs. */
  legalName?: string;
  /** Product ranges, shown as short chips. */
  focus: string[];
  /** One factual sentence. */
  description: string;
  location?: string;
  website?: string;
  /** Logo in /public. Brands without a usable logo render as a text wordmark. */
  logo?: { src: string; width: number; height: number };
  /** Lower-case fragments that identify this manufacturer in a CMS product's `brand` field. */
  match: string[];
}

export const MANUFACTURERS: Manufacturer[] = [
  {
    slug: "fmi",
    name: "FMI",
    legalName: "Fine Manufacturing Industries",
    focus: ["Hardness testers", "Universal testing machines"],
    description: "Makes material testing machines and Rockwell, Brinell and Vickers hardness testers.",
    location: "Miraj, Maharashtra",
    website: "https://finemanufacturing.com/",
    logo: { src: "/images/manufacturers/fmi.jpg", width: 120, height: 116 },
    match: ["fmi", "fine"],
  },
  {
    slug: "truemet",
    name: "TRUEMET",
    focus: ["Hardness testers", "UTMs", "Microscopes", "Sample preparation"],
    description: "Makes hardness testers, universal testing machines, microscopes and sample preparation equipment.",
    location: "Delhi",
    website: "https://truemet.in/",
    match: ["truemet", "truement"],
  },
  {
    slug: "medprime",
    name: "Medprime",
    legalName: "Medprime Technologies",
    focus: ["Digital microscopes", "CILIKA", "MICALYS"],
    description: "Makes CILIKA digital microscopes and MICALYS whole slide scanners.",
    location: "Thane, Maharashtra",
    website: "https://www.medprimetech.com/",
    logo: { src: "/images/manufacturers/medprime.png", width: 110, height: 110 },
    match: ["medprime", "cilika", "micalys"],
  },
  {
    slug: "fie",
    name: "FIE",
    legalName: "Fuel Instruments & Engineers",
    focus: ["Universal testing machines", "Hardness testers", "Impact testers"],
    description: "Makes universal testing machines, hardness testers, impact testers and compression testers.",
    location: "Ichalkaranji, Maharashtra",
    website: "https://www.fietest.com/",
    logo: { src: "/images/manufacturers/fie.png", width: 189, height: 131 },
    match: ["fie", "fuel instruments"],
  },
  {
    slug: "king",
    name: "KING",
    focus: ["Portable hardness testers"],
    description: "Portable hardness testers.",
    logo: { src: "/images/manufacturers/king.png", width: 154, height: 154 },
    match: ["king"],
  },
  {
    slug: "demeq",
    name: "DEMEQ",
    legalName: "DEMEQ S.R.L. (dmq)",
    focus: ["Portable hardness testers", "Thickness gauges"],
    description: "Makes portable Leeb and UCI hardness testers, plus thickness and ultrasonic gauges.",
    location: "Buenos Aires, Argentina",
    website: "https://www.demeq.com/",
    logo: { src: "/images/manufacturers/demeq.png", width: 231, height: 87 },
    match: ["dmq", "demeq"],
  },
  {
    slug: "dynascan",
    name: "DynaScan",
    legalName: "Dynascan Inspection Systems",
    focus: ["Profile projectors", "Video measuring machines"],
    description: "Makes optical comparators, profile projectors, video measuring machines and gear inspection systems.",
    website: "http://www.dynascan.info/",
    logo: { src: "/images/manufacturers/dynascan.png", width: 147, height: 88 },
    match: ["dynascan"],
  },
  {
    slug: "mahr",
    name: "Mahr",
    focus: ["Precision measuring instruments", "Metrology"],
    description: "Precision measuring instruments and metrology systems.",
    website: "https://metrology.mahr.com/en-int/",
    logo: { src: "/images/manufacturers/mahr.png", width: 171, height: 89 },
    match: ["mahr"],
  },
  {
    slug: "caltech",
    name: "Caltech",
    legalName: "Caltech Instruments",
    focus: ["Coating inspection", "Corrosion testing", "Welding inspection"],
    description: "Makes coating inspection, cathodic protection, corrosion testing and welding inspection instruments.",
    location: "Mumbai",
    website: "https://www.caltechindia.com/",
    logo: { src: "/images/manufacturers/caltech.png", width: 200, height: 123 },
    match: ["caltech"],
  },
];

export const manufacturerBySlug = (slug: string) => MANUFACTURERS.find((m) => m.slug === slug);

/** The manufacturer a CMS `brand` value belongs to ("KING Tester CORP" -> KING), if listed. */
export function manufacturerForBrand(brand?: string | null): Manufacturer | undefined {
  const b = (brand || "").toLowerCase().trim();
  if (!b) return undefined;
  const words = b.split(/[^a-z0-9]+/).filter(Boolean);
  return MANUFACTURERS.find((m) => m.match.some((frag) => b === frag || words.includes(frag)));
}
