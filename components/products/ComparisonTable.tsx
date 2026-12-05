"use client";

import { useMemo, useState } from "react";
import type { SpecRow } from "@/lib/specs";

export interface ComparisonColumn {
  id: string;
  title: string;
  subtitle?: string;
  href?: string;
  specs: SpecRow[];
}

/**
 * Side-by-side comparison keyed by canonical spec id, so the same quantity is one row even when
 * the source labels differ. Rows are ordered by first appearance. "Differences only" hides rows
 * whose value is the same in every column.
 */
export default function ComparisonTable({
  columns,
  caption,
  firstColumnLabel = "Specification",
}: {
  columns: ComparisonColumn[];
  caption: string;
  firstColumnLabel?: string;
}) {
  const [diffOnly, setDiffOnly] = useState(false);

  const rows = useMemo(() => {
    const order: { id: string; label: string }[] = [];
    const seen = new Set<string>();
    columns.forEach((c) =>
      c.specs.forEach((s) => {
        if (!seen.has(s.id)) {
          seen.add(s.id);
          order.push({ id: s.id, label: s.label });
        }
      }),
    );
    return order.map((r) => {
      const values = columns.map((c) => c.specs.find((s) => s.id === r.id)?.value ?? "");
      const distinct = new Set(values.map((v) => v.trim().toLowerCase()));
      return { ...r, values, same: distinct.size === 1 };
    });
  }, [columns]);

  if (columns.length < 2) return null;
  const shown = diffOnly ? rows.filter((r) => !r.same) : rows;
  const differing = rows.filter((r) => !r.same).length;

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {columns.length} side by side{columns.length > 2 ? ". Scroll sideways on small screens." : "."}
        </p>
        {differing > 0 && differing < rows.length && (
          <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-2.5 text-sm font-medium text-foreground">
            <input type="checkbox" checked={diffOnly} onChange={(e) => setDiffOnly(e.target.checked)} className="h-4 w-4 accent-[hsl(var(--primary))]" />
            Show differences only ({differing})
          </label>
        )}
      </div>
      <div className="overflow-x-auto rounded-lg border border-border" tabIndex={0} role="region" aria-label={caption}>
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead className="bg-surface">
            <tr>
              <th scope="col" className="sticky left-0 z-10 min-w-[140px] border-r border-border bg-surface p-3 font-semibold text-foreground sm:min-w-[190px] sm:p-4">
                {firstColumnLabel}
              </th>
              {columns.map((c) => (
                <th key={c.id} scope="col" className="min-w-[170px] p-3 align-bottom font-semibold text-foreground sm:min-w-[210px] sm:p-4">
                  {c.href ? (
                    <a href={c.href} className="text-primary underline-offset-2 hover:underline">
                      {c.title}
                    </a>
                  ) : (
                    c.title
                  )}
                  {c.subtitle && <span className="mt-0.5 block text-xs font-normal text-muted-foreground">{c.subtitle}</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {shown.map((r) => (
              <tr key={r.id}>
                <th scope="row" className="sticky left-0 z-10 border-r border-border bg-background p-3 font-medium text-muted-foreground sm:p-4">
                  {r.label}
                </th>
                {r.values.map((v, i) => (
                  <td key={columns[i].id} className={"p-3 align-top sm:p-4 " + (r.same ? "text-muted-foreground" : "text-foreground")}>
                    {v || <span aria-label="Not specified">—</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
