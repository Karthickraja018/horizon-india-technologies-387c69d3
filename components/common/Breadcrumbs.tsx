import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { absoluteUrl } from "@/lib/site";
import JsonLd from "@/components/common/JsonLd";

export interface Crumb {
  name: string;
  /** Omit for the current page. */
  href?: string;
}

/** Breadcrumb trail plus matching BreadcrumbList structured data. "Home" is added automatically. */
export default function Breadcrumbs({ items, currentPath }: { items: Crumb[]; currentPath: string }) {
  const trail: Crumb[] = [{ name: "Home", href: "/" }, ...items];
  const structured = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.href ?? currentPath),
    })),
  };

  return (
    <>
      <JsonLd data={structured} />
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
          {trail.map((c, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={`${c.name}-${i}`} className="flex items-center gap-1.5 min-w-0">
                {c.href && !last ? (
                  <Link href={c.href} className="rounded-sm hover:text-foreground hover:underline underline-offset-2">
                    {c.name}
                  </Link>
                ) : (
                  <span aria-current="page" className="truncate text-foreground">
                    {c.name}
                  </span>
                )}
                {!last && <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden />}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
