import { mergeCells, type SpecTableData } from "@/lib/specTable";
import { cn } from "@/lib/utils";

/**
 * Bordered label/value table. A type with several models gets one column per model; a value
 * shared by neighbouring models is one cell across them.
 */
export default function SpecTable({ data, caption }: { data: SpecTableData; caption: string }) {
  const { columns, rows } = data;
  const several = columns.length > 1;

  return (
    <div className="overflow-x-auto rounded-md border border-border" role="region" aria-label={caption} tabIndex={0}>
      <table className={cn("w-full border-collapse text-left text-sm", columns.length > 2 && "min-w-[640px]")}>
        <caption className="sr-only">{caption}</caption>
        {several && (
          <thead>
            <tr className="border-b-2 border-foreground/70 bg-muted text-foreground">
              <th scope="col" className="sticky left-0 bg-muted px-3.5 py-2.5 font-semibold">
                Model
              </th>
              {columns.map((c) => (
                <th key={c} scope="col" className="border-l border-border px-3.5 py-2.5 font-semibold">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-t border-border first:border-t-0">
              <th scope="row" className="sticky left-0 w-32 min-w-[8rem] bg-surface px-3.5 py-2.5 align-top font-semibold text-foreground sm:w-56">
                {row.label}
              </th>
              {mergeCells(row.values).map((cell, i) => (
                <td key={i} colSpan={cell.span} className="border-l border-border px-3.5 py-2.5 align-top text-foreground">
                  {cell.value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
