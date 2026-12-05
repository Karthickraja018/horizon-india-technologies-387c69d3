"use client";

import { useState } from "react";
import type { SpecRow } from "@/lib/specs";

const INITIAL_ROWS = 10;

/** Label/value specification sheet. Stacks on phones, two columns from sm up. */
export default function SpecsTable({ rows, caption }: { rows: SpecRow[]; caption: string }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? rows : rows.slice(0, INITIAL_ROWS);
  const hidden = Math.max(rows.length - INITIAL_ROWS, 0);

  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <table className="w-full text-left text-[15px]">
        <caption className="sr-only">{caption}</caption>
        <tbody className="divide-y divide-border">
          {visible.map((r) => (
            <tr key={r.id} className="grid sm:table-row even:bg-surface/60">
              <th scope="row" className="px-4 pt-3 font-normal text-muted-foreground sm:w-2/5 sm:py-3 sm:align-top">
                {r.label}
              </th>
              <td className="px-4 pb-3 font-medium text-foreground break-words sm:py-3">{r.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {hidden > 0 && (
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}
          className="w-full border-t border-border px-4 py-3 text-left text-sm font-semibold text-accent hover:bg-surface"
        >
          {expanded ? "Show fewer specifications" : `Show all ${rows.length} specifications`}
        </button>
      )}
    </div>
  );
}
