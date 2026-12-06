export type FontPairingId =
  | "editorial-heritage"
  | "minimal-executive"
  | "royal-monument"
  | "modern-consulting";

export interface FontPairingOption {
  id: FontPairingId;
  label: string;
  subtitle: string;
  recommended?: boolean;
}

export const defaultFontPairingId: FontPairingId = "editorial-heritage";

export const fontPairingOptions: readonly FontPairingOption[] = [
  {
    id: "editorial-heritage",
    label: "Playfair & Jakarta",
    subtitle: "Recommended — Authoritative international editorial serif + crisp sans",
    recommended: true,
  },
  {
    id: "modern-consulting",
    label: "DM Serif & Inter",
    subtitle: "Sculptural corporate serif + precision advisory UI sans",
  },
  {
    id: "minimal-executive",
    label: "Outfit & Jakarta",
    subtitle: "Contemporary architectural all-sans Vision 2030 style",
  },
  {
    id: "royal-monument",
    label: "Cinzel & Manrope",
    subtitle: "Classical engraved crest serif + crisp modern sans",
  },
] as const;
