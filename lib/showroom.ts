import { FEATURED_SLIDES, type FeaturedSlide } from "@/lib/featured";

/**
 * The six machines on the home-page stage, in display order. Each is one of the featured
 * products (lib/featured). If `public/models/<id>.glb` exists the stage shows that 3D model;
 * otherwise it shows the product photo. See docs/content-guide.md ("3D models").
 */
export const SHOWROOM_IDS = ["utm", "rockwell", "king", "microscope", "projector", "vickers"] as const;

export interface ShowroomMachine extends FeaturedSlide {
  photo: string;
  photoOnWhite: boolean;
}

const SHOWROOM_PHOTOS = {
  utm: { photo: "/images/products/special-purpose-servo-universal-testing-machine.jpg", photoOnWhite: true },
  rockwell: { photo: "/images/showroom/rockwell.webp", photoOnWhite: true },
  king: { photo: "/images/showroom/king.webp", photoOnWhite: false },
  microscope: { photo: "/images/showroom/microscope.webp", photoOnWhite: true },
  projector: { photo: "/images/showroom/projector.webp", photoOnWhite: true },
  vickers: { photo: "/images/products/computerised-vickers-hardness-tester.jpg", photoOnWhite: true },
} satisfies Record<(typeof SHOWROOM_IDS)[number], Pick<ShowroomMachine, "photo" | "photoOnWhite">>;

export const SHOWROOM: ShowroomMachine[] = SHOWROOM_IDS.map((id) => {
  const slide = FEATURED_SLIDES.find((s) => s.id === id);
  if (!slide) throw new Error(`Showroom machine "${id}" is not in lib/featured.ts`);
  return { ...slide, ...SHOWROOM_PHOTOS[id] };
});

/** Public URL of a machine's 3D model. */
export const modelUrl = (id: string) => `/models/${id}.glb`;
