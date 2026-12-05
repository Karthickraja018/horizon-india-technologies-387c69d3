import type { ReactNode } from "react";
import Breadcrumbs, { type Crumb } from "@/components/common/Breadcrumbs";

/** Standard inner-page header: breadcrumbs, eyebrow, H1 and lead paragraph on the surface band. */
export default function PageHeader({
  crumbs,
  path,
  eyebrow,
  title,
  lead,
  children,
}: {
  crumbs: Crumb[];
  path: string;
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <Breadcrumbs items={crumbs} currentPath={path} />
        <div className="mt-6 md:mt-8 max-w-3xl">
          {eyebrow && <p className="text-sm font-semibold text-accent">{eyebrow}</p>}
          <h1 className="mt-2 font-heading text-3xl sm:text-4xl md:text-[2.75rem] font-bold leading-[1.1] tracking-tight text-primary [text-wrap:balance]">
            {title}
          </h1>
          {lead && <div className="mt-4 text-base md:text-lg leading-relaxed text-muted-foreground">{lead}</div>}
          {children}
        </div>
      </div>
    </header>
  );
}
