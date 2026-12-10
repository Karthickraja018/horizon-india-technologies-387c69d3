/**
 * Featured products shown in the home-page slider, in the order the business supplied them.
 * Copy is deliberately general (what the equipment is for, no figures). `search` hands the
 * visitor to the catalogue search, so slides never link to a slug that might not exist.
 */
export interface FeaturedSlide {
  id: string;
  title: string;
  blurb: string;
  /** Manufacturer slug (lib/manufacturers) when the slide is a specific brand's product. */
  manufacturer?: string;
  /** One or two photos shown side by side. */
  images: { src: string; alt: string; width: number; height: number }[];
  /** Catalogue search term for "View range". */
  search: string;
}

export const FEATURED_SLIDES: FeaturedSlide[] = [
  {
    id: "utm",
    title: "Universal Testing Machines",
    blurb: "Tensile, compression and bend testing of metals and other materials.",
    images: [{ src: "/images/featured/universal-testing-machine.png", alt: "Universal testing machine", width: 378, height: 378 }],
    search: "universal testing",
  },
  {
    id: "rockwell",
    title: "Rockwell Hardness Testers",
    blurb: "Fast, repeatable hardness checks for production floors and quality labs.",
    images: [{ src: "/images/featured/rockwell-hardness-tester.png", alt: "Rockwell hardness tester", width: 288, height: 230 }],
    search: "rockwell",
  },
  {
    id: "king",
    title: "KING Portable Hardness Tester",
    blurb: "Take the test to the part: large castings, forgings and on-site checks.",
    manufacturer: "king",
    images: [{ src: "/images/featured/king-portable-hardness-tester.png", alt: "KING portable hardness tester", width: 236, height: 236 }],
    search: "portable hardness",
  },
  {
    id: "portable",
    title: "Portable Hardness Testers",
    blurb: "Handheld digital testers for quick checks on installed or oversized parts.",
    images: [
      { src: "/images/featured/demeq-portable-hardness-tester.png", alt: "Handheld portable hardness tester", width: 296, height: 355 },
      { src: "/images/featured/portable-hardness-tester.png", alt: "Portable hardness tester with printer stand", width: 635, height: 800 },
    ],
    search: "portable hardness",
  },
  {
    id: "microscope",
    title: "Metallurgical & Stereo Microscopes",
    blurb: "Inspect microstructure, surfaces and small parts clearly.",
    images: [
      { src: "/images/featured/metallurgical-microscope.png", alt: "Inverted metallurgical microscope", width: 300, height: 300 },
      { src: "/images/featured/stereo-microscope.png", alt: "Stereo microscope", width: 296, height: 296 },
    ],
    search: "microscope",
  },
  {
    id: "cilika",
    title: "CILIKA Digital Microscopes",
    blurb: "Screen-based digital microscopes for labs and classrooms.",
    manufacturer: "medprime",
    images: [
      { src: "/images/featured/cilika-microscope.png", alt: "CILIKA digital microscope", width: 86, height: 142 },
      { src: "/images/featured/cilika-stereo-microscope.png", alt: "CILIKA digital stereo microscope", width: 106, height: 141 },
    ],
    search: "cilika",
  },
  {
    id: "projector",
    title: "Profile Projectors",
    blurb: "Check the shape and dimensions of small parts on a magnified screen.",
    images: [{ src: "/images/featured/profile-projector.png", alt: "Profile projector", width: 224, height: 225 }],
    search: "profile projector",
  },
  {
    id: "vickers",
    title: "Vickers Hardness Testers",
    blurb: "Hardness testing of small parts, thin sections and case-hardened layers.",
    images: [{ src: "/images/featured/vickers-hardness-tester.png", alt: "Vickers hardness testers", width: 670, height: 350 }],
    search: "vickers",
  },
];
