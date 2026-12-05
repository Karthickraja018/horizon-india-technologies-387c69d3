import type { SpecRow } from "@/lib/specs";

export type { SpecRow };

export interface ProductImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

/** A product family (CMS `products`), e.g. "Brinell Hardness Testing Machine". */
export interface Product {
  id: string;
  name: string;
  /** Model code of the family, used when it has no separate models. */
  model: string;
  category: string;
  categorySlug: string;
  /** Product type inside the category, e.g. "Brinell Hardness Testers". */
  subCategory?: string;
  slug: string;
  image: string;
  imageAlt?: string;
  /** Hero image first, then gallery images. */
  gallery: ProductImage[];
  description: string;
  shortDescription?: string;
  brand?: string;
  series?: string;
  isFeatured?: boolean;
  /** Listing of accessories rather than an instrument (sub-category or name says so). */
  isAccessory: boolean;
  features: string[];
  /** Family-level specifications, canonicalised. */
  specs: SpecRow[];
  /** Specification labels the CMS marks as "confirm with model/quotation" (no value is shown for them). */
  unconfirmed: string[];
  applications: string[];
  standardsSupported: string[];
  variants: ProductVariant[];
  accessories: Accessory[];
  /** Verified datasheet uploaded in the CMS, if any. */
  pdfUrl?: string;
  updatedAt?: string;
  seo?: {
    title?: string;
    description?: string;
    keywords?: string;
    ogImage?: string;
  };
}

/** A model of a product family (CMS `productVariants`), e.g. "TKB-3000". */
export interface ProductVariant {
  id: string;
  modelName: string;
  type?: string;
  /** Model specifications merged over the family's, canonicalised; `varies` marks model-specific rows. */
  specs: SpecRow[];
  /** Specification labels to be confirmed with the quotation for this model. */
  unconfirmed: string[];
  shortDescription?: string;
  features: string[];
  standards: string[];
  images: ProductImage[];
  accessories: Accessory[];
  pdfUrl?: string;
  displayOrder?: number;
  featuredVariant?: boolean;
}

export interface Accessory {
  id: string;
  name: string;
  category: "standard" | "optional";
  description?: string;
  image?: string;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  icon: string;
  /** Catalogue listings in the category (instrument families plus accessory listings). See lib/counts. */
  productCount: number;
  /** Instrument families in the category. */
  instrumentCount: number;
  /** Instrument models across those families; accessory items are not models. */
  modelCount: number;
  /** Accessory listings in the category. */
  accessoryListingCount: number;
  image?: string;
  seoTitle?: string;
  seoDescription?: string;
  /** Product types inside the category, with counts (e.g. "Brinell Hardness Testers", 8). */
  subCategories?: { name: string; count: number }[];
}
