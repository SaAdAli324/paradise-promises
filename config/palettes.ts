export type PaletteId =
  | "royal-emerald"
  | "obsidian-ivory"
  | "sovereign-navy"
  | "warm-limestone"
  | "champagne-pine";

export interface PaletteOption {
  id: PaletteId;
  label: string;
  subtitle: string;
  recommended?: boolean;
  headerSwatchClass: string;
  accentSwatchClass: string;
  canvasSwatchClass: string;
}

export const defaultPaletteId: PaletteId = "royal-emerald";

export const paletteOptions: readonly PaletteOption[] = [
  {
    id: "royal-emerald",
    label: "Royal Emerald",
    subtitle: "Recommended — Saudi emerald header & warm alabaster",
    recommended: true,
    headerSwatchClass: "pp-swatch-emerald-header",
    accentSwatchClass: "pp-swatch-emerald-accent",
    canvasSwatchClass: "pp-swatch-emerald-canvas",
  },
  {
    id: "obsidian-ivory",
    label: "Obsidian & Ivory",
    subtitle: "Logo-matched obsidian header, warm ivory canvas",
    headerSwatchClass: "pp-swatch-obsidian-header",
    accentSwatchClass: "pp-swatch-obsidian-accent",
    canvasSwatchClass: "pp-swatch-obsidian-canvas",
  },
  {
    id: "sovereign-navy",
    label: "Sovereign Navy",
    subtitle: "Midnight navy header & crisp pearl page",
    headerSwatchClass: "pp-swatch-navy-header",
    accentSwatchClass: "pp-swatch-navy-accent",
    canvasSwatchClass: "pp-swatch-navy-canvas",
  },
  {
    id: "warm-limestone",
    label: "Riyadh Limestone",
    subtitle: "Warm Najdi sand header & espresso ink",
    headerSwatchClass: "pp-swatch-limestone-header",
    accentSwatchClass: "pp-swatch-limestone-accent",
    canvasSwatchClass: "pp-swatch-limestone-canvas",
  },
  {
    id: "champagne-pine",
    label: "Champagne & Pine",
    subtitle: "Champagne linen header & Saudi green",
    headerSwatchClass: "pp-swatch-champagne-header",
    accentSwatchClass: "pp-swatch-champagne-accent",
    canvasSwatchClass: "pp-swatch-champagne-canvas",
  },
] as const;
