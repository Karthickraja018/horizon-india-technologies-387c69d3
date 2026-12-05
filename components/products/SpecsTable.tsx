"use client";

import { useState } from "react";
import type { SpecRow } from "@/lib/specs";

const INITIAL_ROWS = 10;

function Rows({ rows }: { rows: SpecRow[] }) {
  return (
    <>
      {rows.map((r) => (
        <tr key={r.id} className="grid sm:table-row even:bg-surface/60">
          <th scope="row" className="px-4 pt-3 font-normal text-muted-foreground sm:w-2/5 sm:py-3 sm:align-top">
            {r.label}
          </th>
          <td className="px-4 pb-3 font-medium text-foreground break-words sm:py-3">{r.value}</td>
        </tr>
      ))}
    </>
  );
}

function GroupHeading({ children }: { children: React.ReactNode }) {
  return (
    <tr className="bg-surface">
      <th scope="colgroup" colSpan={2} className="px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-[0.06em] text-primary">
        {children}
      </th>
    </tr>
  );
}

/**
 * Label/value specification sheet. Stacks on phones, two columns from sm up.
 * For a model of a multi-model family (`modelName` and `modelCount` given, rows carrying
 * `varies`), rows are grouped into what is specific to the model and what every model shares.
 */
export default function SpecsTable({
  rows,
  caption,
  modelName,
  modelCount,
}: {
  rows: SpecRow[];
  caption: string;
  modelName?: string;
  modelCount?: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const grouped = Boolean(modelName && modelCount && modelCount > 1 && rows.some((r) => r.varies !== undefined));
  const specific = grouped ? rows.filter((r) => r.varies) : [];
  const common = grouped ? rows.filter((r) => !r.varies) : rows;

  // Model-specific rows are always shown; the shared list is shortened.
  const commonLimit = Math.max(INITIAL_ROWS - specific.length, 4);
  const visibleCommon = expanded ? common : common.slice(0, commonLimit);
  const hidden = Math.max(common.length - commonLimit, 0);

  return (
    <div className="overflow-hidden rounded-md border border-border">
      <table className="w-full text-left text-[15px]">
        <caption className="sr-only">{caption}</caption>
        {grouped && specific.length > 0 && (
          <tbody className="divide-y divide-border">
            <GroupHeading>Specific to model {modelName}</GroupHeading>
            <Rows rows={specific} />
          </tbody>
        )}
        <tbody className="divide-y divide-border border-t border-border first:border-t-0">
          {grouped && <GroupHeading>Common to all {modelCount} models</GroupHeading>}
          <Rows rows={visibleCommon} />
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
