"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

/** Model selector for one compare column. The choice is kept in the URL (?m<productId>=<model>). */
export default function CompareModelPicker({
  productId,
  productName,
  models,
  value,
}: {
  productId: string;
  productName: string;
  models: { slug: string; name: string }[];
  value: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  return (
    <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">
      Model
      <select
        value={value}
        aria-label={`Model of ${productName} to compare`}
        onChange={(e) => {
          const next = new URLSearchParams(params.toString());
          next.set(`m${productId}`, e.target.value);
          router.replace(`${pathname}?${next.toString()}`, { scroll: false });
        }}
        className="h-10 w-full rounded-md border border-input bg-background px-2.5 text-sm font-semibold text-foreground"
      >
        {models.map((m) => (
          <option key={m.slug} value={m.slug}>
            {m.name}
          </option>
        ))}
      </select>
    </label>
  );
}
