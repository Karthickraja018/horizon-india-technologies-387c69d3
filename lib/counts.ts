/**
 * The one place catalogue numbers are defined. Every count on the site (hero, catalogue header,
 * category pages, navigation, about page) comes from these functions.
 *
 * Terms, as used across the site:
 * - Catalogue listing: one CMS `products` document (an instrument family or an accessory listing).
 * - Instrument family: a listing that is an instrument, e.g. "AC Servo Ball Screw UTM".
 * - Model: one orderable instrument model of a family (CMS `productVariants`), e.g. "F-50".
 *   A family with no separate model records is one model.
 * - Accessory listing: a listing of accessories, e.g. "Microscope Eyepieces". Its items are
 *   stored as variants in the CMS but are not instrument models, so they are counted apart.
 */

/** Accessory listings are product records too; they are not instruments. */
export function isAccessoryListing(name: string, subCategory?: string | null): boolean {
  return /accessor/i.test(name) || /accessor/i.test(subCategory || "");
}

export interface Countable {
  isAccessory: boolean;
  /** Number of model (variant) records attached to the listing. */
  variantCount: number;
}

/** Instrument models a listing contributes. */
export function modelsOf(item: Countable): number {
  return item.isAccessory ? 0 : Math.max(item.variantCount, 1);
}

export interface CatalogueTally {
  /** All catalogue listings (instrument families plus accessory listings). */
  listings: number;
  instruments: number;
  models: number;
  accessoryListings: number;
  /** Items inside accessory listings. */
  accessoryItems: number;
}

export function tally(items: Countable[]): CatalogueTally {
  const t: CatalogueTally = { listings: 0, instruments: 0, models: 0, accessoryListings: 0, accessoryItems: 0 };
  for (const item of items) {
    t.listings += 1;
    if (item.isAccessory) {
      t.accessoryListings += 1;
      t.accessoryItems += item.variantCount;
    } else {
      t.instruments += 1;
      t.models += modelsOf(item);
    }
  }
  return t;
}

export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** "11 products · 30 models · 2 accessory ranges" for a category. */
export function categoryCounts(c: { instrumentCount: number; modelCount: number; accessoryListingCount: number }): string {
  return [
    plural(c.instrumentCount, "product"),
    plural(c.modelCount, "model"),
    c.accessoryListingCount > 0 ? plural(c.accessoryListingCount, "accessory range") : "",
  ]
    .filter(Boolean)
    .join(" · ");
}
