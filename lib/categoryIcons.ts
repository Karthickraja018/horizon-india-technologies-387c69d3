import {
  ArrowDownToDot,
  Box,
  Crosshair,
  Hammer,
  Layers,
  LayoutGrid,
  Microscope,
  MoveVertical,
  ScanSearch,
  type LucideIcon,
} from "lucide-react";

/** One technical icon per category slug: what the instrument physically does. */
const ICONS: Record<string, LucideIcon> = {
  "hardness-testing": ArrowDownToDot, // indenter pressed into the surface
  "universal-testing-machines": MoveVertical, // tension / compression along one axis
  "impact-testing": Hammer, // pendulum strike
  "material-testing": Layers, // specimen preparation
  microscopes: Microscope,
  "digital-microscopes-slide-scanners": ScanSearch,
  "profile-projectors": Crosshair, // projected profile on a crosshair screen
};

export const ALL_PRODUCTS_ICON = LayoutGrid;

export function categoryIcon(slug: string): LucideIcon {
  return ICONS[slug] ?? Box;
}
