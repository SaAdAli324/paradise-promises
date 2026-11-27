export type BackgroundModeId =
  | "custom-horizon"
  | "sky-sand"
  | "warm-ivory"
  | "pure-white"
  | "riyadh-sand";

export interface BackgroundOption {
  id: BackgroundModeId;
  label: string;
  subtitle: string;
  recommended?: boolean;
  swatchClass: string;
}

export const defaultBackgroundId: BackgroundModeId = "custom-horizon";

export const backgroundOptions: readonly BackgroundOption[] = [
  {
    id: "custom-horizon",
    label: "Palm & Plane",
    subtitle: "Recommended — Palm, plane, and Arabian desert horizon",
    recommended: true,
    swatchClass: "pp-bg-swatch-custom-horizon",
  },
  {
    id: "sky-sand",
    label: "70/30 Sky & Sand",
    subtitle: "Minimalist 70% pale sky & 30% Arabian sand horizon",
    swatchClass: "pp-bg-swatch-sky-sand",
  },
  {
    id: "warm-ivory",
    label: "Warm Ivory",
    subtitle: "Warm limestone alabaster canvas (#F5F0E6)",
    swatchClass: "pp-bg-swatch-warm-ivory",
  },
  {
    id: "pure-white",
    label: "Pure White",
    subtitle: "Crisp bright white canvas (#FFFFFF)",
    swatchClass: "pp-bg-swatch-pure-white",
  },
  {
    id: "riyadh-sand",
    label: "Riyadh Sand",
    subtitle: "Richer warm Najdi sandstone canvas (#EDE5D4)",
    swatchClass: "pp-bg-swatch-riyadh-sand",
  },
] as const;
