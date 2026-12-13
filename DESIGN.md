---
name: Horizon India Technologies
description: Industrial equipment showroom and technical catalogue with pale photo stages, ink headings and Horizon blue actions.
colors:
  primary: "hsl(210 75% 40%)"
  primary-foreground: "hsl(0 0% 100%)"
  accent: "hsl(210 75% 40%)"
  accent-hover: "hsl(210 77% 33%)"
  accent-foreground: "hsl(0 0% 100%)"
  background: "hsl(0 0% 100%)"
  surface: "hsl(210 20% 97%)"
  muted: "hsl(210 18% 95%)"
  foreground: "hsl(214 45% 14%)"
  copy: "hsl(214 18% 30%)"
  muted-foreground: "hsl(214 11% 42%)"
  border: "hsl(214 15% 90%)"
  success: "hsl(152 62% 30%)"
  destructive: "hsl(0 72% 44%)"
typography:
  display:
    fontFamily: "Barlow Semi Condensed, Inter, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 700
    lineHeight: 1
  page:
    fontFamily: "Barlow Semi Condensed, Inter, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.05
  section:
    fontFamily: "Barlow Semi Condensed, Inter, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.08
  subsection:
    fontFamily: "Barlow Semi Condensed, Inter, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.15
  title:
    fontFamily: "Barlow Semi Condensed, Inter, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.25
  body:
    fontFamily: "Inter, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: "1.25rem"
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-foreground}"
    rounded: "{rounded.md}"
    height: "48px"
    padding: "0 24px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-brochure:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    height: "44px"
    padding: "0 20px"
  button-brochure-hover:
    backgroundColor: "{colors.surface}"
  enquiry-input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    height: "44px"
    padding: "0 14px"
  navigation-link:
    textColor: "{colors.copy}"
    rounded: "{rounded.md}"
    height: "40px"
    padding: "0 12px"
  filter-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    height: "36px"
    padding: "0 12px"
  product-card:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
  spec-table:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
  mobile-quote-button:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
    height: "48px"
---

# Design System: Horizon India Technologies

## Overview

**Creative North Star**

Industrial equipment showroom

The home page gives the instrument the most visual space. The active machine stands on a pale stage with a soft contact shadow. On range pages, contained photography and aligned specifications make the equipment easy to inspect.

Semi-condensed headings in ink navy establish the hierarchy, and blue marks what a visitor can act on. White surfaces and fine dividers keep the technical details easy to scan.

**Key characteristics**

- Large, uncropped machine photography on neutral stages.
- Barlow Semi Condensed headings paired with Inter for text and controls.
- Fine borders, compact controls and scrollable specification comparisons.

## Colors

**The rule: Horizon blue means "you can act on this".** It never colors headings, decoration or bands.

- **Horizon blue** (`primary` and `accent`) is for quote and submit buttons, text links, and selected states (current nav item, chosen thumbnail, checkbox, showroom progress). Pair solid blue fills with white text and use the darker `accent-hover` on hover. The keyboard outline uses the same blue through `--ring`.
- **Ink** (`foreground`) is for headings, the contact strip, the closing call-to-action band and secondary button labels.
- **Text has three steps:** `foreground` for headings, `copy` for paragraphs, `muted-foreground` for details, hints and decorative icons.
- **White and cool gray** form the base. Use `background` for the page and white cards, `surface` for page headers, photo stages and table row labels, `muted` for table column headers and subdued controls, and `border` for outlines and dividers.
- **Success green and error red** signal confirmed enquiries and validation errors. Validation pairs a destructive border with text under the affected input. Delivery errors use a tinted alert with recovery links.

The semantic CSS properties and their utility mappings are defined in `@app/globals.css` and `@tailwind.config.ts`.

## Typography

Barlow Semi Condensed gives headings a compact silhouette. Inter carries paragraphs, fields, navigation, model specifications and labels. The historical heading variable `--font-manrope` resolves to Barlow Semi Condensed in `@app/layout.tsx`.

Use the heading classes from `@app/globals.css` instead of setting size and weight on each element:

| Class | Use | Size (small to wide) | Weight |
|---|---|---|---|
| `type-display` | Home hero only | 2.75 / 4 / 4.5rem | 700 |
| `type-page` | Inner-page H1 | 2.25 / 2.75 / 3.25rem | 700 |
| `type-section` | Home section H2, closing band | 2 / 2.5rem | 700 |
| `type-subsection` | H2 within a page, variant and service titles | 1.5 / 1.75rem | 600 |
| `type-title` | Panel, group, dialog and form-section titles | 1.25rem | 600 |

- **Reading text** usually runs at 16px with 1.625 line-height. Page leads rise to 18px from `md`. Dense supporting text and many controls use 15px. Form labels and spec cells use 14px.
- **Equipment names in cards** use Inter at 14 to 16px, so they read as items under a group heading.
- **Labels** are sentence case and muted. Page headers carry no label above the title, because the breadcrumbs already say where the visitor is.

## Layout

- Shared page sections sit in a centered 1320px container, with 16px side padding at the base viewport, 24px from `sm` and 32px from `lg`. Inner-page headers use 32px vertical padding, increasing to 48px from `md`.
- The home stage stacks on small screens and uses a 5:7 text-to-stage split from `lg`. Variant detail uses a 12-column grid from `lg`, with five columns for imagery and seven for reading. Tables with more than two model columns occupy the full variant width.
- The all-equipment listing starts at two columns, moves to three at `md` and four at `xl`. Its filters move from an inline disclosure to a sidebar at `lg`.
- The navigation bar stays sticky at 72px tall. The ink contact strip appears from `md` and scrolls away. Below `md`, the bottom action bar uses safe-area padding and the page reserves 80px after its content.
- The principal layout changes occur at `sm` 640px, `md` 768px, `lg` 1024px and `xl` 1280px.

## Elevation & Depth

The site is largely flat. Tonal changes and 1px borders distinguish page bands, cards and tables. The product-card hover, sticky navigation and product menu use neutral shadows based on `foreground`. Dialogs sit above a 40% charcoal overlay.

The showroom uses a pool of light and a soft floor shadow under the machine. Catalogue and range photographs use a flat, 4:3 pale stage. The image is contained and multiply-blended so white supplier-photo backgrounds merge into the panel.

## Shapes

The shared corner scale derives from an 8px base radius. Most buttons, inputs, filters and cards use 6px corners. Variant panels and larger photo stages use 8px. The mobile quote dialog uses 12px top corners and a square bottom edge. Full rounding is used for small elements such as carousel controls and quote-count badges.

## Components

- **Buttons.** There are three levels. Quote and submit actions are solid Horizon blue with white text, typically 48px high with 24px horizontal padding. Companion actions such as brochure downloads, View range and Search use ink text and a thin neutral outline that darkens on hover. Navigation such as View all is a blue text link. Pending form submissions dim the button to 60% opacity.
- **Fields and feedback.** Standard enquiry inputs are 44px tall with 14px horizontal padding. Give each field a visible label and show its hint or error immediately below. Focus uses a blue border and a 2px translucent blue ring. Use a red border for invalid fields and retain the text error. See `@components/forms/fields.tsx`.
- **Navigation and filters.** Desktop navigation uses a blue 2px underline for the current route and hover. Below 1024px it opens a bordered menu beneath the header. Active catalogue filters are 36px removable chips with a pale fill, 1px border and trailing close icon. See `@components/common/Navbar.tsx` and `@components/products/AllEquipment.tsx`.
- **Equipment cards.** The 4:3 photo panel sits above the category label and range title. Cards with variants can show a divided list of links. The outlined quote action sits at the foot of the card. Hover strengthens the border and adds a shallow shadow. Keyboard focus on the primary link outlines the card. See `@components/products/ProductCard.tsx`.
- **Specification tables.** Use 14px type, 14px horizontal and 10px vertical cell padding, and pale sticky row-label cells. Multi-model comparisons use a gray header with a 2px ink rule below it, with adjacent equal values merged. Tables with more than two model columns have a 640px minimum width inside a focusable horizontal scroll region. See `@components/products/SpecTable.tsx`.
- **Showroom.** The active machine sits in the center with its name and contextual quote below it. A range link appears when the catalogue contains a match. The main quote and browse actions sit beside or above the showroom. Adjacent machines fade toward the stage edges on wider screens. Visitors can step through the machines with arrow buttons or swipe on touchscreens. The entry animation rises 14px over 700ms with easing `(0.2, 0.7, 0.2, 1)`. The 6.5-second rotation pauses on hover. Keyboard focus, manual navigation and the pause control stop it until visitors choose to play it again. Reduced motion disables automatic rotation and photo tilt. See `@components/home/HeroSection.tsx`.
- **Quote dialog and mobile action bar.** The dialog is a bottom sheet below 640px and a centered panel on wider screens, with a 92vh height cap and internal scrolling. The bottom bar keeps WhatsApp and phone as 48px square outlined controls alongside a flexible Horizon blue quote button. See `@components/forms/QuoteFormModal.tsx` and `@components/common/MobileCTABar.tsx`.

## Do's and Don'ts

### Do

- **Do** use 4:3 stages and contain the full instrument in range imagery.
- **Do** pair Horizon blue fills with white action text.
- **Do** keep secondary actions neutral so the blue action stands alone.
- **Do** keep keyboard focus visible with the blue 2px outline or the component's equivalent ring.
- **Do** let wide model tables scroll inside their own region with row labels in view.
- **Do** preserve the reduced-motion setting for showroom autoplay and entrance effects.

### Don't

- **Don't** use blue on headings, icons, bands or anything that cannot be clicked or selected.
- **Don't** crop the instrument to make it fill the product stage.
- **Don't** apply the showroom's contact shadow to standard range photos or photo panels.
