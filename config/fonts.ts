export type FontPairingId =
  | "minimal-executive"
  | "editorial-heritage"
  | "royal-monument"
  | "modern-consulting";

export interface FontPairingOption {
  id: FontPairingId;
  label: string;
  subtitle: string;
  recommended?: boolean;
}

export const defaultFontPairingId: FontPairingId = "minimal-executive";

export const fontPairingOptions: readonly FontPairingOption[] = [
  {
    id: "minimal-executive",
    label: "Outfit & Jakarta",
    subtitle: "Recommended — Contemporary architectural all-sans Vision 2030 style",
    recommended: true,
  },
  {
    id: "editorial-heritage",
    label: "Playfair & Jakarta",
    subtitle: "High-contrast editorial serif + warm geometric sans",
  },
  {
    id: "royal-monument",
    label: "Cinzel & Manrope",
    subtitle: "Classical engraved crest serif + crisp modern sans",
  },
  {
    id: "modern-consulting",
    label: "DM Serif & Inter",
    subtitle: "Sculptural corporate serif + precision advisory UI sans",
  },
] as const;
