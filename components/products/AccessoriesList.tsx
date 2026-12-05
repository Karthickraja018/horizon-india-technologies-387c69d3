"use client";

import { useState } from "react";
import { CheckCircle2, PlusCircle } from "lucide-react";
import { Accessory } from "@/types";

const PREVIEW = 6;

function Group({ title, items, icon }: { title: string; items: Accessory[]; icon: "included" | "optional" }) {
  const [open, setOpen] = useState(false);
  const visible = open ? items : items.slice(0, PREVIEW);
  const Icon = icon === "included" ? CheckCircle2 : PlusCircle;

  return (
    <div>
      <h3 className="text-base font-semibold text-foreground pb-3 mb-1 border-b border-border">
        {title} <span className="font-normal text-muted-foreground">({items.length})</span>
      </h3>
      <ul className="divide-y divide-border">
        {visible.map((acc) => (
          <li key={acc.id} className="flex gap-3 items-start py-3.5">
            <Icon className={icon === "included" ? "w-4 h-4 mt-0.5 shrink-0 text-hero-accent" : "w-4 h-4 mt-0.5 shrink-0 text-muted-foreground"} aria-hidden />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground leading-snug">{acc.name}</p>
              {acc.description && <p className="text-sm text-muted-foreground leading-relaxed mt-0.5">{acc.description}</p>}
            </div>
          </li>
        ))}
      </ul>
      {items.length > PREVIEW && (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="mt-2 text-sm font-semibold text-hero-accent hover:text-hero-accent-hover rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {open ? "Show fewer" : `Show all ${items.length}`}
        </button>
      )}
    </div>
  );
}

export default function AccessoriesList({ accessories }: { accessories: Accessory[] }) {
  if (!accessories || accessories.length === 0) return null;

  const standard = accessories.filter((a) => a.category === "standard");
  const optional = accessories.filter((a) => a.category === "optional");

  return (
    <div>
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground mb-6 md:mb-8">Accessories</h2>
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
        {standard.length > 0 && <Group title="Included as standard" items={standard} icon="included" />}
        {optional.length > 0 && <Group title="Optional add-ons" items={optional} icon="optional" />}
      </div>
    </div>
  );
}
