import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

interface ProductPhotoProps {
  src?: ImageProps["src"] | null;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Size/shape of the stage. Defaults to a 4:3 panel. */
  className?: string;
  /** Inner breathing room around the instrument. */
  inset?: "sm" | "md" | "lg";
  /** Hover zoom when the photo sits inside a link card. */
  interactive?: boolean;
}

const INSET = { sm: "p-[8%]", md: "p-[10%]", lg: "p-[12%]" } as const;

/**
 * Every product photo sits on the same "inspection stage": a pale panel with a faint
 * measurement grid and a floor shadow. Photos are fitted (never cropped) and
 * multiply-blended, so the white backgrounds of supplier photos dissolve into the
 * stage instead of showing up as white boxes of different sizes.
 */
export default function ProductPhoto({ src, alt, sizes, priority, className, inset = "md", interactive }: ProductPhotoProps) {
  return (
    <div className={cn("product-stage relative aspect-[4/3] w-full overflow-hidden", className)}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn(
            "object-contain mix-blend-multiply",
            INSET[inset],
            interactive && "transition-transform duration-500 ease-out group-hover:scale-[1.04]",
          )}
        />
      ) : (
        <span className="absolute inset-0 flex items-center justify-center text-xs text-muted-foreground">Photo coming soon</span>
      )}
    </div>
  );
}
