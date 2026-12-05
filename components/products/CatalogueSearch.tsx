import { Search } from "lucide-react";

/**
 * Plain GET form to /products?view=all&q=..., so search works before (and without) JavaScript.
 * The all-equipment view takes over with live filtering once hydrated.
 */
export default function CatalogueSearch({
  defaultValue = "",
  id = "catalogue-search",
  label = "Search equipment",
  placeholder = "Product, model, brand, application or standard",
  className,
}: {
  defaultValue?: string;
  id?: string;
  label?: string;
  placeholder?: string;
  className?: string;
}) {
  return (
    <form role="search" action="/products" method="get" className={className}>
      <input type="hidden" name="view" value="all" />
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div className="flex">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input
            id={id}
            name="q"
            type="search"
            defaultValue={defaultValue}
            placeholder={placeholder}
            autoComplete="off"
            className="h-12 w-full rounded-l-md border border-r-0 border-input bg-background pl-10 pr-3 text-[15px] text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
          />
        </div>
        <button type="submit" className="h-12 shrink-0 rounded-r-md bg-primary px-5 text-[15px] font-semibold text-primary-foreground hover:bg-primary/90">
          Search
        </button>
      </div>
    </form>
  );
}
