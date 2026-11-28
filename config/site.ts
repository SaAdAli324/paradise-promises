import type { StaticImageData } from "next/image";
import paradisePromisesCrest from "@/public/shirka daman almaladh logo/WhatsApp Image 2026-11-25 at 5.14.07 PM.jpeg";

export interface ContactPhoneItem {
  id: string;
  label: string;
  display: string;
  href: string | null;
}

export interface OfficeLocationItem {
  id: string;
  label: string;
  address: string;
  mapLabel: string;
  mapUrl: string | null;
}

export interface SocialLinkItem {
  id: "linkedin" | "instagram" | "x" | "facebook";
  label: string;
  href: string | null;
}

export interface SiteConfig {
  brandName: string;
  marketLabel: string;
  copyrightYear: number;
  logo: StaticImageData;
  logoAlt: string;
  // TODO: replace all null/placeholder values with client-verified details.
  canonicalBaseUrl: string | null;
  contactEmail: string;
  contactEmailHref: string | null;
  whatsappDigits: string | null;
  phones: readonly ContactPhoneItem[];
  offices: readonly OfficeLocationItem[];
  socials: readonly SocialLinkItem[];
}

export const siteConfig: SiteConfig = {
  brandName: "Paradise Promises",
  marketLabel: "Saudi Arabia",
  copyrightYear: 2026,
  logo: paradisePromisesCrest,
  logoAlt: "Paradise Promises circular gold crest",
  canonicalBaseUrl: null,
  contactEmail: "[TODO: info@domain.com]",
  contactEmailHref: null,
  whatsappDigits: null,
  phones: [
    {
      id: "ksa",
      label: "KSA Office",
      display: "[TODO: +966 XX XXX XXXX]",
      href: null,
    },
    {
      id: "secondary",
      label: "WhatsApp / Desk",
      display: "[TODO: +92 / +966 XX XXX XXXX]",
      href: null,
    },
  ],
  offices: [
    {
      id: "office-1",
      label: "[TODO: Office 1 City]",
      address: "[TODO: Verified Saudi Arabia office street address]",
      mapLabel: "View on Map [TODO]",
      mapUrl: null,
    },
    {
      id: "office-2",
      label: "[TODO: Office 2 City]",
      address: "[TODO: Verified second office street address]",
      mapLabel: "View on Map [TODO]",
      mapUrl: null,
    },
  ],
  socials: [
    { id: "linkedin", label: "LinkedIn", href: null },
    { id: "instagram", label: "Instagram", href: null },
    { id: "x", label: "X", href: null },
    { id: "facebook", label: "Facebook", href: null },
  ],
};

export function buildWhatsAppHref(prefilledMessage: string): string {
  if (!siteConfig.whatsappDigits) {
    return "/formation#consultation";
  }
  const cleanDigits = siteConfig.whatsappDigits.replace(/\D/g, "");
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(prefilledMessage)}`;
}
