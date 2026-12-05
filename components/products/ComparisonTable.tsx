const BUILT_IN: [string, string][] = [
  ["Type", "type"],
  ["Test loads", "majorLoads"],
  ["Minor loads", "minorLoads"],
  ["Resolution", "resolution"],
];

/** Side-by-side variant comparison. Scrolls sideways on small screens with the label column pinned. */
export default function ComparisonTable({ variants }: { variants: any[] }) {
  if (!variants || variants.length < 2) return null;

  const rows: string[] = [];
  BUILT_IN.forEach(([label, field]) => {
    if (variants.some((v) => v[field])) rows.push(label);
  });
  variants.forEach((v) => Object.keys(v.specifications || {}).forEach((k) => !rows.includes(k) && rows.push(k)));

  const valueOf = (v: any, label: string) => {
    const builtIn = BUILT_IN.find(([l]) => l === label);
    return (builtIn ? v[builtIn[1]] : v.specifications?.[label]) || "—";
  };

  return (
    <div>
      <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Compare models</h2>
      <p className="text-sm text-muted-foreground mb-6">
        {variants.length} models side by side{variants.length > 2 ? ". Scroll sideways to see them all." : "."}
      </p>
      <div className="rounded-xl border border-border overflow-x-auto">
        <table className="w-full text-sm text-left border-collapse">
          <caption className="sr-only">Specification comparison of {variants.length} models</caption>
          <thead className="bg-muted/60">
            <tr>
              <th scope="col" className="sticky left-0 z-10 bg-muted p-3 sm:p-4 font-semibold text-foreground min-w-[140px] sm:min-w-[200px] border-r border-border">
                Specification
              </th>
              {variants.map((v) => (
                <th key={v.id} scope="col" className="p-3 sm:p-4 font-semibold text-foreground min-w-[160px] sm:min-w-[200px] align-bottom">
                  {v.modelName}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((label) => (
              <tr key={label}>
                <th scope="row" className="sticky left-0 z-10 bg-card p-3 sm:p-4 font-medium text-muted-foreground border-r border-border">
                  {label}
                </th>
                {variants.map((v) => (
                  <td key={`${v.id}-${label}`} className="p-3 sm:p-4 text-foreground align-top">
                    {valueOf(v, label)}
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
