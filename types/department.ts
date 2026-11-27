import type { StaticImageData } from "next/image";

export type DepartmentId = "formation" | "travel" | "third";

export type DepartmentStatus = "active" | "under-development";

export type LogoFit = "standard" | "zoom";

export interface DepartmentConfig {
  id: DepartmentId;
  indexLabel: string;
  name: string;
  shortName: string;
  arabicName?: string;
  monogram?: string;
  href: string;
  status: DepartmentStatus;
  statusLabel: string;
  logo: StaticImageData | null;
  logoAlt: string;
  logoFit: LogoFit;
  showcaseImage: StaticImageData;
  showcaseImageAlt: string;
}

export interface GatewayDepartmentCardContent {
  department: DepartmentConfig;
  categoryLabel: string;
  description: string;
  ctaLabel: string;
}

export interface GatewayContent {
  eyebrow: string;
  headingLead: string;
  headingAccent: string;
  summary: string;
  cards: GatewayDepartmentCardContent[];
}

export interface DepartmentHeaderContent {
  departmentName: string;
  backLabel: string;
  backHref: string;
  statusLabel: string;
}

export interface FormationHomeContent {
  eyebrow: string;
  heading: string;
  summary: string;
  scopeNote: string;
  backLabel: string;
  backHref: string;
}

export interface UnderDevelopmentContent {
  eyebrow: string;
  heading: string;
  summary: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
}
