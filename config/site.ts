import type { StaticImageData } from "next/image";
import paradisePromisesCrest from "@/public/shirka daman almaladh logo/WhatsApp Image 2026-11-25 at 5.14.07 PM.jpeg";

export interface SiteConfig {
  brandName: string;
  marketLabel: string;
  copyrightYear: number;
  logo: StaticImageData;
  logoAlt: string;
  // TODO: add verified contact & canonical domain values when supplied by the owner.
  canonicalBaseUrl: string | null;
  contactEmail: string | null;
  contactPhone: string | null;
  whatsappNumber: string | null;
}

export const siteConfig: SiteConfig = {
  brandName: "Paradise Promises",
  marketLabel: "Saudi Arabia",
  copyrightYear: 2026,
  logo: paradisePromisesCrest,
  logoAlt: "Paradise Promises circular gold crest",
  canonicalBaseUrl: null,
  contactEmail: null,
  contactPhone: null,
  whatsappNumber: null,
};
