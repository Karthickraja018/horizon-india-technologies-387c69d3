import Image from "next/image";
import type { Manufacturer } from "@/lib/manufacturers";
import { cn } from "@/lib/utils";

/**
 * A manufacturer's logo, or a monogram tile when no usable logo file exists.
 * `size` is the height of the logo box; width follows the logo's own proportions.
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
        className="flex h-12 w-12 items-center justify-center rounded-md bg-surface font-heading text-xl font-extrabold text-primary"
      >
        {name.charAt(0)}
      </span>
    );
  }
  return (
    <Image
      src={logo.src}
      alt={decorative ? "" : `${name} logo`}
      width={logo.width}
      height={logo.height}
      className={cn("h-full w-auto max-w-full object-contain", className)}
    />
  );
}
