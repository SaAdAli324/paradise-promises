import type { StaticImageData } from "next/image";
import type { FaqItem } from "@/types/common";
import type { TravelIconKey } from "@/types/travel";

export interface TravelRelatedCardItem {
  title: string;
  eyebrow: string;
  summary: string;
  href: string;
}

export interface TravelServiceStep {
  number: string;
  title: string;
  description: string;
}

export interface TravelServiceDetail {
  slug: string;
  title: string;
  eyebrow: string;
  shortSummary: string;
  overviewHeading: string;
  overviewParagraphs: readonly string[];
  idealFor: readonly string[];
  includedItems: readonly string[];
  steps: readonly TravelServiceStep[];
  faqs: readonly FaqItem[];
  relatedSlugs: readonly string[];
  whatsappPrefill: string;
  icon: TravelIconKey;
  image: StaticImageData;
  imageAlt: string;
}

export interface TravelVehicleDetail {
  slug: string;
  name: string;
  category: string;
  categorySlug: "sedans" | "vans" | "suvs-coaches" | "luxury";
  tagline: string;
  shortSummary: string;
  image: StaticImageData;
  imageAlt: string;
  overviewParagraphs: readonly string[];
  specs: readonly { label: string; value: string }[];
  cabinFeatures: readonly string[];
  highlights: readonly string[];
  recommendedRoutes: readonly string[];
  chauffeurStandards: readonly string[];
  faqs: readonly FaqItem[];
  relatedSlugs: readonly string[];
  whatsappPrefill: string;
  featured?: boolean;
}

export interface TravelRouteEntry {
  id: string;
  code: string;
  title: string;
  summary: string;
  whatsappPrefill: string;
}

export interface TravelRouteGroup {
  id: string;
  eyebrow: string;
  heading: string;
  description: string;
  items: readonly TravelRouteEntry[];
}

export interface TravelRoundTripDetail {
  id: string;
  code: string;
  title: string;
  routeLine: string;
  summary: string;
  legs: readonly string[];
  recommendedFor: string;
  featured?: boolean;
  whatsappPrefill: string;
}

export interface TravelRoundTripComparisonRow {
  feature: string;
  trackA: string;
  trackB: string;
  trackC: string;
  custom: string;
}

export interface TravelCityCoverage {
  id: string;
  city: string;
  eyebrow: string;
  summary: string;
  image: StaticImageData;
  imageAlt: string;
  pickupPoints: readonly string[];
  popularLinks: readonly { label: string; href: string }[];
  whatsappPrefill: string;
}

export interface TravelZiyaratDetail {
  slug: string;
  title: string;
  eyebrow: string;
  shortSummary: string;
  overview: string;
  image: StaticImageData;
  imageAlt: string;
  landmarks: readonly { name: string; note: string }[];
  planningNotes: readonly string[];
  faqs: readonly FaqItem[];
  relatedSlugs: readonly string[];
  whatsappPrefill: string;
}

export type TravelGuideWidgetKind =
  | "duas"
  | "clock"
  | "hijri"
  | "qibla"
  | "currency"
  | "weather";

export interface TravelGuideDuaItem {
  title: string;
  occasion: string;
  arabic: string;
  transliteration: string;
  translation: string;
}

export interface TravelGuideDetail {
  slug: string;
  title: string;
  eyebrow: string;
  shortSummary: string;
  image: StaticImageData;
  imageAlt: string;
  widgetKind: TravelGuideWidgetKind;
  guidanceHeading: string;
  guidancePoints: readonly string[];
  duas?: readonly TravelGuideDuaItem[];
  faqs: readonly FaqItem[];
  whatsappPrefill: string;
}

export interface TravelAboutSubpage {
  slug: string;
  title: string;
  eyebrow: string;
  shortSummary: string;
  image: StaticImageData;
  imageAlt: string;
  imageAspect?: "4/3" | "4/5";
  imageObjectPosition?: "center" | "top";
  signature?: { name: string; role: string };
  showTeam?: boolean;
  sections: readonly { heading: string; paragraphs: readonly string[] }[];
  pillarsHeading: string;
  pillars: readonly { title: string; description: string }[];
  highlights: readonly string[];
  faqs: readonly FaqItem[];
  relatedSlugs: readonly string[];
  whatsappPrefill: string;
}

export interface TravelLegalSection {
  id: string;
  heading: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
}

export interface TravelLegalDocument {
  eyebrow: string;
  title: string;
  summary: string;
  image: StaticImageData;
  imageAlt: string;
  lastUpdated: string;
  sections: readonly TravelLegalSection[];
  whatsappPrefill: string;
}

export interface TravelFaqGroup {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  icon: TravelIconKey;
  image: StaticImageData;
  imageAlt: string;
  items: readonly FaqItem[];
}
