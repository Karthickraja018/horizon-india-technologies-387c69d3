"use client";

import { useMemo, useState } from "react";

interface SpecsTableProps {
  specifications: Record<string, string>;
}

const INITIAL_ROWS = 8;

/** Label/value spec sheet. Stacks on phones, two columns from sm up. */
const SpecsTable = ({ specifications }: SpecsTableProps) => {
  const [expanded, setExpanded] = useState(false);
  const allSpecs = useMemo(() => Object.entries(specifications), [specifications]);
  const visibleSpecs = expanded ? allSpecs : allSpecs.slice(0, INITIAL_ROWS);
  const hiddenCount = Math.max(allSpecs.length - INITIAL_ROWS, 0);

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <dl className="divide-y divide-border">
        {visibleSpecs.map(([key, value]) => (
          <div key={key} className="grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-6 gap-y-0.5 px-4 sm:px-5 py-3 even:bg-muted/30">
            <dt className="text-xs sm:text-sm text-muted-foreground">{key}</dt>
            <dd className="text-sm font-medium text-foreground break-words">{value}</dd>
          </div>
        ))}
      </dl>

      {hiddenCount > 0 && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="w-full border-t border-border px-5 py-3 text-left text-sm font-semibold text-hero-accent hover:bg-muted/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        >
          {expanded ? "Show fewer specifications" : `Show all ${allSpecs.length} specifications`}
        </button>
      )}
    </div>
  );
};

export default SpecsTable;
