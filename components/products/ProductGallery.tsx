"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import ProductPhoto from "@/components/products/ProductPhoto";
import { cn } from "@/lib/utils";
import type { ProductImage } from "@/types";

/**
 * Main photo with thumbnails (when there is more than one image) and a full-size view.
 * In the full-size view, clicking or pressing Enter on the photo toggles 2x zoom at that point.
 */
export default function ProductGallery({ images, title, priority }: { images: ProductImage[]; title: string; priority?: boolean }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");

  // A different model may bring different images.
  const key = images.map((i) => i.src).join("|");
  useEffect(() => setIndex(0), [key]);
  useEffect(() => {
    if (!open) setZoomed(false);
  }, [open]);

  const current = images[index] ?? images[0];

  return (
    <div className="flex flex-col gap-3">
      <div className="relative">
        <ProductPhoto
          src={current?.src}
          alt={current?.alt || title}
          sizes="(max-width: 1024px) 100vw, 640px"
          className="aspect-[4/3] rounded-lg border border-border"
          inset="md"
          priority={priority}
        />
        {current && (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="absolute bottom-3 right-3 inline-flex h-10 items-center gap-2 rounded-md border border-border bg-background px-3 text-sm font-semibold text-foreground hover:border-primary/40"
          >
            <ZoomIn className="h-4 w-4" aria-hidden /> View larger
          </button>
        )}
      </div>

      {images.length > 1 && (
        <ul className="flex gap-2 overflow-x-auto scrollbar-none" aria-label="Product photos">
          {images.map((img, i) => (
            <li key={img.src} className="shrink-0">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Photo ${i + 1} of ${images.length}`}
                aria-current={i === index ? "true" : undefined}
                className={cn(
                  "relative block h-16 w-20 overflow-hidden rounded-md border bg-surface",
                  i === index ? "border-primary ring-1 ring-primary" : "border-border hover:border-primary/40",
                )}
              >
                <Image src={img.src} alt="" fill sizes="80px" className="object-contain p-1.5 mix-blend-multiply" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-5xl w-[calc(100vw-2rem)] p-0 gap-0 overflow-hidden">
          <DialogTitle className="sr-only">{title}</DialogTitle>
          <DialogDescription className="sr-only">Full-size product photo. Activate the photo to zoom in or out.</DialogDescription>
          {current && (
            <button
              type="button"
              onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                if (e.clientX && e.clientY) setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
                else setOrigin("50% 50%");
                setZoomed((z) => !z);
              }}
              aria-pressed={zoomed}
              aria-label={zoomed ? "Zoom out" : "Zoom in"}
              className={cn("relative block h-[75vh] w-full overflow-hidden bg-white", zoomed ? "cursor-zoom-out" : "cursor-zoom-in")}
            >
              <Image
                src={current.src}
                alt={current.alt || title}
                fill
                sizes="(max-width: 1100px) 100vw, 1024px"
                quality={90}
                className="object-contain p-6 transition-transform duration-200"
                style={{ transform: zoomed ? "scale(2)" : "none", transformOrigin: origin }}
              />
            </button>
          )}
          {images.length > 1 && (
            <div className="flex items-center justify-between border-t border-border px-4 py-3 text-sm">
              <button type="button" onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)} className="h-10 rounded-md px-3 font-semibold text-foreground hover:bg-surface">
                Previous
              </button>
              <span className="tabular-nums text-muted-foreground">
                {index + 1} / {images.length}
              </span>
              <button type="button" onClick={() => setIndex((i) => (i + 1) % images.length)} className="h-10 rounded-md px-3 font-semibold text-foreground hover:bg-surface">
                Next
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
