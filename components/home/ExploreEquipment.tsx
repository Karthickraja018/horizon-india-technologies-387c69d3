import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductPhoto from "@/components/products/ProductPhoto";
import CatalogueSearch from "@/components/products/CatalogueSearch";
import type { CataloguePreviewGroup } from "@/lib/catalogue";
import { productHref } from "@/lib/ranges";
import { cn } from "@/lib/utils";

interface ExploreEquipmentProps {
  groups: CataloguePreviewGroup[];
}

export default function ExploreEquipment({ groups }: ExploreEquipmentProps) {
  return (
    <section id="range" aria-labelledby="range-title" className="scroll-mt-[72px] bg-background py-14 md:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
          <h2 id="range-title" className="min-w-0 type-section [overflow-wrap:anywhere]">
            Our product range
          </h2>
          <CatalogueSearch id="home-search" placeholder="Name or model" className="w-full shrink-0 md:w-80 lg:w-[26rem]" />
        </div>

        {groups.length > 0 && (
          <div className="mt-8 grid gap-x-8 gap-y-8 lg:grid-cols-2">
            {groups.map(({ category, items }) => (
              <div key={category.slug} className="min-w-0 border-t border-border pt-3 [container-type:inline-size]">
                <div className="flex min-h-11 items-center justify-between gap-3">
                  <h3 id={`range-${category.slug}`} className="min-w-0 type-title [overflow-wrap:anywhere]">
                    {category.name}
                  </h3>
                  <Link
                    href={`/products/${category.slug}`}
                    className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-md px-2 text-sm font-semibold text-primary underline-offset-2 hover:underline"
                  >
                    View all<span className="sr-only"> in {category.name}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>

                <ul
                  aria-labelledby={`range-${category.slug}`}
                  className="mt-3 grid list-none grid-cols-2 gap-3 [@container(min-width:28rem)]:grid-cols-3 [@container(min-width:36.5rem)]:grid-cols-4"
                >
                  {items.slice(0, 4).map((item, index) => (
                    <li
                      key={item.id}
                      className={cn(
                        "min-w-0",
                        index === 2 && "hidden [@container(min-width:28rem)]:block",
                        index === 3 && "hidden [@container(min-width:36.5rem)]:block",
                      )}
                    >
                      <Link
                        href={productHref(item)}
                        className="group flex h-full flex-col overflow-hidden rounded-md border border-border bg-card transition-[border-color,box-shadow] hover:border-foreground/25 hover:shadow-card-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:border-foreground/40"
                      >
                        <ProductPhoto
                          src={item.image}
                          alt=""
                          sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 200px"
                          className="border-b border-border"
                        />
                        <span className="break-words p-3 text-sm font-medium leading-snug text-foreground group-hover:text-primary">
                          {item.name}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 flex justify-center md:mt-8">
          <Link href="/products" className="btn-outline h-12 whitespace-nowrap text-sm">
            View all categories <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
