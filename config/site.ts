import type { StaticImageData } from "next/image";
import paradisePromisesGroupLogo from "@/public/paradise promises group/paradise promises group logo.jpeg";
import type { DepartmentId } from "@/types/department";

export interface ContactPhoneItem {
  id: string;
  label: string;
  display: string;
  href: string | null;
}

export interface DepartmentContactConfig {
  phones: readonly ContactPhoneItem[];
  whatsappDigits: string | null;
  socials: readonly SocialLinkItem[];
}

export interface OfficeLocationItem {
  id: string;
  label: string;
  address: string;
  mapUrl: string | null;
}

export interface SocialLinkItem {
  id: "linkedin" | "instagram" | "x" | "facebook";
  label: string;
  href: string | null;
}

export interface SiteConfig {
  brandName: string;
  groupName: string;
  marketLabel: string;
  copyrightYear: number;
  logo: StaticImageData;
  logoAlt: string;
  // TODO: supply canonical production domain and remaining social/address details before launch.
  canonicalBaseUrl: string | null;
  commercialRegistrationNumber: string;
  officeHours: string;
  contactEmail: string;
  contactEmailHref: string | null;
  departmentContacts: Record<DepartmentId, DepartmentContactConfig>;
  offices: readonly OfficeLocationItem[];
}

export const siteConfig: SiteConfig = {
  brandName: "Paradise Promises",
  groupName: "Paradise Promises Group",
  marketLabel: "Saudi Arabia",
  copyrightYear: 2026,
  logo: paradisePromisesGroupLogo,
  logoAlt: "Paradise Promises Group gold crest logo",
  canonicalBaseUrl: null,
  commercialRegistrationNumber: "7054627349",
  officeHours: "10:00 AM – 10:00 PM (KSA Time)",
  contactEmail: "info@paradisepromisesgroup.com",
  contactEmailHref: "mailto:info@paradisepromisesgroup.com",
  departmentContacts: {
    formation: {
      phones: [
        {
          id: "formation-ksa",
          label: "Paradise Formations",
          display: "+966 59 829 3578",
          href: "tel:+966598293578",
        },
      ],
      whatsappDigits: "966598293578",
      socials: [
        {
          id: "facebook",
          label: "Paradise Formations on Facebook",
          href: "https://www.facebook.com/ParadiseFortmation",
        },
        { id: "linkedin", label: "LinkedIn", href: null },
        { id: "instagram", label: "Instagram", href: null },
        { id: "x", label: "X", href: null },
      ],
    },
    travel: {
      phones: [
        {
          id: "travel-ksa-1",
          label: "Travels & Tours Line 1",
          display: "+966 57 279 7428",
          href: "tel:+966572797428",
        },
        {
          id: "travel-ksa-2",
          label: "Travels & Tours Line 2",
          display: "+966 57 848 3140",
          href: "tel:+966578483140",
        },
      ],
      whatsappDigits: "966572797428",
      socials: [
        { id: "facebook", label: "Facebook", href: null },
        { id: "linkedin", label: "LinkedIn", href: null },
        { id: "instagram", label: "Instagram", href: null },
        { id: "x", label: "X", href: null },
      ],
    },
    third: {
      phones: [
        {
          id: "almaladh-ksa",
          label: "Shirka Daman Almaladh",
          display: "+966 59 182 1645",
          href: "tel:+966591821645",
        },
      ],
      whatsappDigits: "966591821645",
      socials: [
        { id: "facebook", label: "Facebook", href: null },
        { id: "linkedin", label: "LinkedIn", href: null },
        { id: "instagram", label: "Instagram", href: null },
        { id: "x", label: "X", href: null },
      ],
    },
  },
  offices: [
    {
      id: "madinah-office",
      label: "Madinah Office",
      address:
        "Suite No. 4, Mezzanine Floor, 7637 King Abdullah Branch Rd, Al Fath, Madinah 42312, Saudi Arabia",
      mapUrl: "https://maps.app.goo.gl/uDfgD5zxopv7yCpz7",
    },
  ],
};

export function getDepartmentContact(
  departmentId: DepartmentId
): DepartmentContactConfig {
  return siteConfig.departmentContacts[departmentId];
}

export function buildWhatsAppHref(
  prefilledMessage: string,
  departmentId: DepartmentId = "formation"
): string {
  const digits = siteConfig.departmentContacts[departmentId].whatsappDigits;
  if (!digits) {
    return "/formation#consultation";
  }
  const cleanDigits = digits.replace(/\D/g, "");
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(prefilledMessage)}`;
}
