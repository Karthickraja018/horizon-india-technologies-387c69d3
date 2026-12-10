# Horizon India Technologies: website audit and refinement plan

> **Update, December 2026:** the CMS (Payload on Supabase) has been removed. The site now reads
> `content/catalogue.json` and `public/images/products/` at build time, and enquiries go to e-mail and
> a Google Sheet. See `docs/content-guide.md`. Sections below that mention the CMS describe the
> earlier setup.


Audited 2026-12-05 against the local CMS (51 product families, 122 models, 7 categories) and
production (`horizon-india-technologies.vercel.app`).

## Architecture

| Part | Location | Stack |
|---|---|---|
| Public website | `horizon-india-technologies-387c69d3/` | Next.js 14 App Router, Tailwind, Radix Dialog, framer-motion |
| CMS / API | `horizon-india-technologies/` | Payload 3 on Postgres (Supabase), Cloudinary media |
| Catalogue source | `horizon-india-technologies/scripts/catalog/catalog.json` | Built from the product spreadsheets, imported with `npm run import:hit` |

Terminology used in the data and kept here:

- **Category**: `categories` collection (Hardness Testing, UTMs, ...).
- **Product family**: `products` document (e.g. *Brinell Hardness Testing Machine*). Has `subCategory` (product type).
- **Model**: `productVariants` document (e.g. *TKB-3000*), linked from `products.variants`. Carries its own spec table, which overrides the family's.
- **Accessory**: `accessories` documents (standard / optional), linked to families and models. Some families are themselves accessory listings (sub-category contains "Accessories").

## Existing functionality that works and is kept

- Category showcase in the hero linked to the category cards below it (`HomeDiscovery`).
- Category page filters: product type and normalised test-standard facets (`extractStandardCodes`), mobile chip rail, compare tray (max 3).
- Product page model selector with `?variant=` deep links, server-rendered model comparison table, accessories split by standard/optional, in-page section nav.
- Legacy model redirects in `next.config.mjs`.
- Leads collection with admin quick filters and e-mail notification hook.
- `AnimatedSection` already renders content immediately (no scroll-reveal hiding content).

## Confirmed problems

### P0: lost leads, wrong signals, unsupported claims

| # | Problem | Evidence | Files |
|---|---|---|---|
| 1 | Calibration form discards submissions and asks for no contact details | `handleSubmit` only calls `setSubmitted(true)` | `app/services/calibration-services-chennai/page.tsx` |
| 2 | Quote modal opens WhatsApp and closes; the CMS save is fire-and-forget, so failures are silent and there is no success state | `submit()` | `components/forms/QuoteFormModal.tsx` |
| 3 | Browser posts straight to the CMS. CMS CORS defaults allow only `www.horizonindiatechnologies.com`, not the Vercel domain, unless `CORS_ORIGINS` is set | `corsOrigins()` | backend `src/payload.config.ts` |
| 4 | No spam protection or server-side validation on leads; lead e-mail interpolates visitor input as raw HTML | `Leads.ts` `afterChange` | backend `src/collections/Leads.ts` |
| 5 | Canonical host, sitemap and robots point to `www.horizonindiatechnologies.com`, which does not resolve | production `robots.txt`, `sitemap.xml` | `app/layout.tsx`, `app/sitemap.ts`, `public/robots.txt` |
| 6 | Unverified claims rendered as fact | "3000+ Clients Served", "300+ Projects", "24h Response SLA", "5 States", "Same-Day Inquiry Response", "Accredited calibration ... accepted for ISO 9001 and IATF 16949", witnessing bodies (IBR, Lloyds, TUV, BVQI, DNV, RITES), calibration turnaround times, founder quote, 2015/2018/2023 timeline, "Authorised dealer for ... global brands", placeholder testimonials marked `TODO(client)` | `TrustBar`, `WhyChooseUs`, `ServicesSection`, `Testimonials`, `about`, calibration page |
| 7 | Invented fallback data | `constants/data.ts` (13 fake products, 10 fake categories incl. NDT/Civil Lab) used as navbar/quote-form fallback; product JSON-LD brand falls back to "FIE"; `getQuickSpecs` falls back to "ASTM / ISO compatible" | `constants/data.ts`, product page, `lib/utils.ts` |

### P1: data consistency

| # | Problem | Evidence |
|---|---|---|
| 8 | 250 distinct spec labels with case and synonym duplicates | `Throat depth`/`Throat Depth`/`Depth of Throat`, `Test loads`/`Test Loads`, `Maximum test height`/`Maximum Test Height`, `Power`/`Power supply`/`Electrical supply`/`Supply`, `Load resolution`/`Load Resolution`, `Test method`/`Test Method`/`Method`, ... |
| 9 | Model overrides merge by raw label, so `Throat Depth` on a model does not replace `Throat depth` on the family and both rows show | `ProductFamilyClient` `specifications` memo |
| 10 | Comparison tables key on raw labels, so the same spec splits into two rows | `ComparisonTable`, `app/products/compare/page.tsx` |
| 11 | Variant fields `majorLoads`/`minorLoads`/`resolution` are shown as "Test loads"/"Minor loads"/"Resolution" even when the value is descriptive ("Pendulum impact", "Settable dwell time") | `ComparisonTable`, `ProductFamilyClient` |
| 12 | Counts disagree: hero counts all families incl. accessory listings as "instruments"; category tiles count families; hero "models" counts variants | `HomeDiscovery`, `products/page.tsx` |
| 13 | `isFeatured` is set on 27 of 51 families, so it is not a curation signal on its own | CMS data |
| 14 | `product.pdf` and gallery images are never mapped, so datasheets and galleries could not show even if uploaded | `lib/api.ts` `mapProduct` |

### P1: catalogue and product pages

| # | Problem | Files |
|---|---|---|
| 15 | `/products` lists categories only; no all-equipment view or global search (search exists only on the home page and ignores brand, applications and standards) | `app/products/page.tsx`, `ExploreEquipment.tsx` |
| 16 | Category filters are not kept in the URL (only the initial `?type=`) | `CategoryClient.tsx` |
| 17 | Product cards show the first three spec rows, whatever they are | `CategoryClient.tsx` |
| 18 | Missing product returns HTTP 200 with an inline "404"; a product is served under any category slug (duplicate URLs) | `app/products/[category]/[product]/page.tsx` |
| 19 | No key-spec summary near the title; single image, no zoom | `ProductFamilyClient.tsx` |

### P2: SEO, accessibility, design

| # | Problem | Files |
|---|---|---|
| 20 | About, Contact and Calibration are client components, so they cannot export metadata and all share the root title | `app/about`, `app/contact`, `app/services/calibration-services-chennai` |
| 21 | No canonical URLs anywhere; no title template | all routes |
| 22 | Fonts loaded with a render-blocking CSS `@import` | `app/globals.css` |
| 23 | Accent blue `hsl(209 68% 49%)` is about 4.1:1 on white, below AA for the small link/eyebrow text that uses it | `app/globals.css` |
| 24 | No skip link; Products menu opens on hover only (not keyboard operable); breadcrumbs on product/about/FAQ are not `nav > ol` | `Navbar.jsx`, pages |
| 25 | Floating "island" header that morphs on scroll; marquee trust bar; glass/gradient CTA band; pinging WhatsApp button; hover lifts on buttons | `Navbar.jsx`, `TrustBar.tsx`, `CTABand.tsx`, `WhatsAppButton.tsx`, `globals.css` |
| 26 | Footer links to `/about#certifications` and `/about#clients`, which do not exist; LinkedIn icon links to linkedin.com root | `Footer.tsx` |
| 27 | `/services` is the home services grid re-used; no service-specific content | `app/services/page.tsx` |
| 28 | Dead code: `CategoriesGrid`, `FeaturedProducts`, `CategoryTile`, `getFeaturedProducts`, `getQuickSpecs`, `getPrioritySpecs`, mock product images | various |
| 29 | ESLint is not configured (`next lint` prompts interactively) | project root |

## Implementation plan (in order)

1. **Leads**: one enquiry route on the website (`/api/enquiry`) that validates, rejects bots (honeypot + minimum fill time), and forwards to the existing Payload `leads` collection server-to-server (removes the CORS dependency). Quote modal, contact form and calibration form all use it, with source page, enquiry type, product and model prefilled, and visible success and error states. WhatsApp stays as a secondary channel.
   Backend: escape HTML in the lead e-mail, validate lengths in a `beforeValidate` hook, and an optional shared key (`LEADS_INGEST_KEY`). **No schema change** — enquiry type, model and source go into the existing `message` field; the product goes into the existing `product` relationship.
2. **Site URL**: a single `siteUrl` (env, else the Vercel production host), `app/robots.ts`, sitemap with `lastModified`, canonical URLs, title template, unique metadata for every route.
3. **Claims**: remove unverified statistics, testimonials, accreditations, witnessing bodies, SLAs and the timeline; keep factual company details already published (addresses, phone, GSTIN, proprietor). Each removed item is listed below for the owner.
4. **Spec normalisation** (`lib/specs.ts`): canonical spec IDs and labels, applied when mapping CMS data, so overrides, product cards and both comparison tables use the same keys. Model rows override family rows by canonical ID. Redundant rows (a "Model" row equal to the model name) are dropped.
5. **Catalogue**: `/products` gets *Categories* and *All equipment* views; global search over name, model, brand, type, applications and standards; filters in the URL; shared product card with key specs; compare across categories.
6. **Product page**: proper 404, canonical category redirect, key-spec summary, gallery with zoom, datasheet links when a PDF exists, quote prefilled with the selected model and page.
7. **Homepage**: industry-specific hero copy with data-derived counts, static credibility strip, curated equipment (one featured instrument per category), applications/industries derived from product data, search that hands off to the catalogue.
8. **Design pass**: AA accent colour, `next/font`, static header with keyboard-operable menu and skip link, flatter CTA band, no hover lifts or ping animation.
9. **Services**: a real `/services` page with service-specific sections and a consultation enquiry.

## CMS migration implications

None of the planned changes alter a collection schema, so no Payload migration is required.
Backend changes are hook and access-function changes only. If a later iteration wants dedicated
lead fields (enquiry type, model, source page, equipment serial), that is a schema change on
`leads`: run `payload migrate:create` and `payload migrate` against Supabase before deploying, and
existing leads keep the data in `message`.

## Owner verification required

These were removed from the site or not added, pending evidence:

- Client count (3000+), projects (300+), "24h response SLA", "same-day response", "5 states covered".
- Calibration accreditation (e.g. NABL / ISO/IEC 17025 scope), acceptance for ISO 9001 / IATF 16949 audits.
- Third-party witnessing bodies: IBR, Lloyds, TUV, BVQI, DNV, RITES.
- Calibration turnaround times (24-48 h, 48-72 h, 48-96 h).
- Founder quote and company timeline (2015 founding, 2018 metrology division, 2023 Coimbatore branch).
- "Authorised dealer" status for each brand (FMI, CILIKA, MICALYS, ...).
- Testimonials: need named, consenting customers.
- Opening hours in the LocalBusiness structured data (Mon-Sat 09:00-18:00).
- LinkedIn company page URL.
- Production domain: set `NEXT_PUBLIC_SITE_URL` once `horizonindiatechnologies.com` resolves.

---

# Second pass (5 December 2026): data integrity, quotations, production readiness

## Catalogue counts: one definition

Counts come from `lib/counts.ts` and nowhere else.

| Term | Definition | Live value |
|---|---|---|
| Catalogue listing | One CMS `products` document | 51 |
| Product (instrument) family | A listing that is an instrument | 45 |
| Accessory range | A listing whose name or type says "accessor" | 6 (23 items) |
| Model | A `productVariants` record of an instrument family; a family with none is one model | 99 |
| Category | Published category with at least one listing | 7 |

The previous site showed **123 models**: 99 instrument models + 23 accessory items stored as
variants + 1 for "Auxiliary Objective Lenses", which has no variants and was counted as one
model. Category model counts had the same error.

## Confirmed data defects (fix in the CMS)

| Defect | Where | Effect on the site now |
|---|---|---|
| Model ID FIT-300EN is used by two different variant records (ids 127, 128) of two different families: *Digital Impact Testing Machine* and *Analogue Impact Testing Machine*. *Double Stand Digital Impact Testing Machine* has model code "DSITM / FIT-300EN". The source sheet (`catalog.json`, Excel rows 77–78) has the same values. | `productVariants` 127, 128; product 72 | Both pages show model FIT-300EN. Needs the manufacturer's model list to correct. |
| Erichsen Cupping SET-20 family spec table is shifted one column (labels hold values: "70–90 mm" → "Sample thickness"); the last value (approx. weight) is missing. Same in the source sheet. | product 56 `specTable` | Misaligned rows are hidden; only the model's two correct rows show. |
| End Quench FEQ-25 model spec row is "FEQ-25" → "Test method". | variant of product 65 | Row hidden. |
| 25 spec values are placeholders ("Confirm selected model", "Model-dependent", "Confirm by model", "As per customer requirement"), almost all on the impact testers. | products 67, 70, 71, 72, 73, 74 and their variants | Not shown as values; the page says those items are confirmed with the quotation. |
| Fatigue Testing Machine family says "Maximum bending moment 2 Nm" while its models are 20 Nm and 40 Nm. | product 48 | Card shows no load figure rather than a contradictory one. |
| Impact testers list the same figure as both "Capacity" and "Charpy capacity" (300 J). | products 70, 71 | Shown once on cards; both rows remain in the spec table. |
| Brand spelled four ways (FMI, Fine Manufacturing Industries, Fine Manufacturing, Fine). | several products | Displayed as FMI; CMS unchanged. |

### Units and manufacturer documentation

Units in the CMS are internally consistent (no `KN`/`KGF`/`NM` variants; 718 rows scanned).
They could not be verified against manufacturer documentation: the only manufacturer documents
in `reference-materials/` are Rockwell testers (FIE RASNE-TS; Fine TRS/TRSN series), and the
catalogue contains no Rockwell products. `GENERAL CATALOGUE.docx` is images without extractable
figures. No datasheet was attached because none matches a catalogue model.

## Site changes in this pass

- Cards summarise a multi-model family at family level: shared values, or the range across models
  (AC Servo UTM shows 5–100 kN, not F-5's 5 kN), captioned "Across N models". Nothing that cannot
  be stated for the whole family is shown.
- Product pages split specifications into "Specific to model X" and "Common to all N models".
- Comparison is limited to one category and excludes accessory ranges; each column picks its model
  (`?m<id>=<model>`); mixed-category links explain what was left out.
- CMS errors now throw instead of returning empty data, so an outage keeps serving the last good
  page (ISR) or shows `app/error.tsx`, instead of turning every product into a 404.
- Quote list (`/quote`): products with model, quantity and optional accessories, stored in the
  browser and sent as one lead through `/api/enquiry`.
- Enquiries: lead reference from the CMS id (`HIT-000123`), duplicate suppression (submission id
  and content fingerprint, 15 min, per server instance), WhatsApp/phone fallback with the typed
  details when delivery fails, privacy note and `/privacy` page.
- Contact form renders on the server (it previously rendered only after JavaScript loaded because
  it read the query string on the client).
- Accessibility fixes: quote dialog returns focus to its opener; "All equipment" filter radios no
  longer share a group name between the sidebar and the phone sheet (the hidden copy unticked the
  visible one).

## CMS migration implications

None. No collection schema changed. Quote-list lines, models, quantities, accessories and the
submission id are written into the existing `leads.message` text; the lead's `product`
relationship links the first line's product.
