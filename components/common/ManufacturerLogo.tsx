import Image from "next/image";
import type { Manufacturer } from "@/lib/manufacturers";
import { cn } from "@/lib/utils";

const AREA = 13000; // target area in px², before the limits below
const MAX_W = 176;
const MAX_H = 64;

/** Display size for a logo of the given proportions. */
function fitLogo(width: number, height: number) {
  const ratio = width / height;
  let h = Math.sqrt(AREA / ratio);
  let w = ratio * h;
  // never enlarge a small file much past its own size, or it turns soft
  const shrink = Math.min(1, MAX_W / w, MAX_H / h, (1.15 * width) / w);
  h *= shrink;
  w *= shrink;
  return { width: Math.round(w), height: Math.round(h) };
}

/**
 * A manufacturer's logo, or a monogram tile when no usable logo file exists.
 * Logos come in every proportion, so each is sized to a similar visual area (not a similar height
 * or width): a wide wordmark and a square emblem then carry the same weight side by side.
 */
export default function ManufacturerLogo({
  manufacturer,
  className,
  decorative = false,
}: {
  manufacturer: Manufacturer;
  className?: string;
  /** The name is already printed next to the logo, so screen readers need not hear it twice. */
  decorative?: boolean;
}) {
  const { logo, name } = manufacturer;
  if (!logo) {
    // No usable logo file: a neutral monogram tile. The name is always printed beside it.
    return (
      <span
        {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": name })}
        className="flex h-12 w-12 items-center justify-center self-center justify-self-center rounded-md bg-surface font-heading text-xl font-extrabold text-foreground"
      >
        {name.charAt(0)}
      </span>
    );
  }
  const size = fitLogo(logo.width, logo.height);
  return (
    <Image
      src={logo.src}
      alt={decorative ? "" : `${name} logo`}
      width={logo.width}
      height={logo.height}
      style={size}
      className={cn("max-w-none object-contain", className)}
    />
  );
}
