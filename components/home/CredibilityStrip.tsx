import { MapPin, Package, ShieldCheck, Wrench } from "lucide-react";
import type { CatalogueStats } from "@/lib/catalogue";

/**
 * Compact static facts. Every item is either derived from the catalogue data or is a business
 * detail already published on the site; no client counts, response times or accreditations.
 */
export default function CredibilityStrip({ stats }: { stats: CatalogueStats }) {
  const brands = stats.brands.slice(0, 4);
  const items = [
    {
      icon: Package,
      title: `${stats.models} models, ${stats.categories} categories`,
      body: brands.length > 0 ? `Including ${brands.join(", ")}${stats.brands.length > brands.length ? " and more" : ""}` : `${stats.categories} equipment categories`,
    },
    { icon: Wrench, title: "Installation & training", body: "Commissioned at your facility" },
    { icon: ShieldCheck, title: "Calibration & service", body: "Maintenance contracts and repairs" },
    { icon: MapPin, title: "Karur & Coimbatore", body: "Serving industry across Tamil Nadu" },
  ];

  return (
    <section aria-label="Why buy from Horizon India Technologies" className="border-b border-border bg-background">
      <ul className="mx-auto grid max-w-[1320px] grid-cols-1 divide-y divide-border px-4 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:divide-x lg:px-8">
        {items.map((it) => (
          <li key={it.title} className="flex items-start gap-3 py-5 sm:py-6 lg:px-6 lg:first:pl-0 lg:last:pr-0">
            <it.icon className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold text-foreground">{it.title}</p>
              <p className="text-sm text-muted-foreground">{it.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
