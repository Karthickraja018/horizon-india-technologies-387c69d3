import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProductPhotoProps {
  src?: string | null;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Size/shape of the stage. Defaults to a 4:3 panel. */
  className?: string;
  /** Inner breathing room around the instrument. */
  inset?: "sm" | "md" | "lg";
}

const INSET = { sm: "p-[7%]", md: "p-[9%]", lg: "p-[10%]" } as const;

/**
 * Product photos sit on a plain neutral panel, fitted (never cropped) and multiply-blended so
 * the white backgrounds of supplier photos merge into the panel.
 */
export default function ProductPhoto({ src, alt, sizes, priority, className, inset = "md" }: ProductPhotoProps) {
  return (
    <div className={cn("product-stage relative aspect-[4/3] w-full overflow-hidden", className)}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.05]", INSET[inset])}
        />
      ) : (
        <span className="absolute inset-0 flex items-center justify-center px-4 text-center text-sm text-muted-foreground">
          Photo on request
        </span>
      )}
    </div>
  );
}
