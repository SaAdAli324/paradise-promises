import type { StaticImageData } from "next/image";
import type { FaqItem } from "@/types/common";

export type TravelIconKey =
  | "plane"
  | "route"
  | "car"
  | "compass"
  | "users"
  | "wheelchair"
  | "clock"
  | "shield"
  | "mapPin"
  | "sparkles"
  | "bookOpen"
  | "calendar"
  | "briefcase"
  | "luggage"
  | "heart"
  | "building";

export interface TravelNavLinkItem {
  label: string;
  href: string;
  description?: string;
}

export interface TravelNavSectionGroup {
  heading?: string;
  items: readonly TravelNavLinkItem[];
}

export interface TravelNavDropdownGroup {
  id: string;
  label: string;
  overviewHref: string;
  sections: readonly TravelNavSectionGroup[];
  wide?: boolean;
}

export interface TravelFooterColumn {
  title: string;
  links: readonly TravelNavLinkItem[];
}

export interface TravelNavigationData {
  primaryLinks: readonly TravelNavLinkItem[];
  dropdowns: readonly TravelNavDropdownGroup[];
  headerCtaLabel: string;
  headerCtaHref: string;
  topBarCtaLabel: string;
  topBarCtaPrefill: string;
  gatewayReturnLabel: string;
  gatewayReturnHref: string;
  footerTagline: string;
  footerColumns: readonly TravelFooterColumn[];
  legalLinks: readonly TravelNavLinkItem[];
}

export interface TravelHeroData {
  pedigreeLabel: string;
  headlineLead: string;
  headlineAccent: string;
  headlineTail: string;
  paragraph: string;
  primaryCtaLabel: string;
  primaryCtaPrefill: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  primaryArchImage: StaticImageData;
  primaryArchAlt: string;
  secondaryArchImage: StaticImageData;
  secondaryArchAlt: string;
  backdropImage: StaticImageData;
  backdropAlt: string;
  proofItems: readonly string[];
}

export interface TravelBoardingPreset {
  id: string;
  label: string;
  itineraryDisplay: string;
  defaultPickup: string;
  defaultDestination: string;
}

export interface TravelBoardingPassData {
  headerTitle: string;
  corridorCode: string;
  stubEyebrow: string;
  stubTitle: string;
  stubDescription: string;
  ctaLabel: string;
  presets: readonly TravelBoardingPreset[];
  pickups: readonly string[];
  destinations: readonly string[];
  vehicles: readonly string[];
}

export interface TravelFleetFilmstripItem {
  id: string;
  category: string;
  title: string;
  capacityHint: string;
  featured?: boolean;
  href: string;
  image: StaticImageData;
  alt: string;
  whatsappPrefill: string;
}

export interface TravelRouteLedgerItem {
  id: string;
  code: string;
  title: string;
  description: string;
  ctaLabel: string;
  whatsappPrefill: string;
  href: string;
}

export interface TravelRoundTripCard {
  id: string;
  code: string;
  title: string;
  routeLine: string;
  description: string;
  featured?: boolean;
  href: string;
  whatsappPrefill: string;
}

export interface TravelUtilityLink {
  id: string;
  label: string;
  href: string;
  icon: TravelIconKey;
}

export interface TravelStatItem {
  id: string;
  value: string;
  label: string;
}

export interface TravelCareItem {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: TravelIconKey;
  whatsappPrefill: string;
}

export interface TravelZiyaratDestination {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  image: StaticImageData;
  alt: string;
  href: string;
  whatsappPrefill: string;
}

export interface TravelProcessStep {
  number: string;
  icon: TravelIconKey;
  title: string;
  description: string;
}

export interface TravelHomeData {
  hero: TravelHeroData;
  boardingPass: TravelBoardingPassData;
  fleetChapter: {
    chapterLabel: string;
    heading: string;
    summary: string;
    viewAllLabel: string;
    viewAllHref: string;
    items: readonly TravelFleetFilmstripItem[];
  };
  routesChapter: {
    chapterLabel: string;
    heading: string;
    summary: string;
    backgroundImage: StaticImageData;
    primaryCtaLabel: string;
    primaryCtaPrefill: string;
    allRoutesLabel: string;
    allRoutesHref: string;
    ledgerItems: readonly TravelRouteLedgerItem[];
    roundTripsHeading: string;
    roundTripsIntro: string;
    roundTrips: readonly TravelRoundTripCard[];
  };
  ziyaratChapter: {
    chapterLabel: string;
    heading: string;
    summary: string;
    primaryCtaLabel: string;
    primaryCtaPrefill: string;
    viewAllLabel: string;
    viewAllHref: string;
    destinations: readonly TravelZiyaratDestination[];
  };
  pilgrimDeskChapter: {
    chapterLabel: string;
    heading: string;
    summary: string;
    careItems: readonly TravelCareItem[];
    utilitiesHeading: string;
    utilities: readonly TravelUtilityLink[];
    b2bEyebrow: string;
    b2bHeading: string;
    b2bSummary: string;
    b2bCtaLabel: string;
    b2bCtaHref: string;
  };
  processChapter: {
    chapterLabel: string;
    heading: string;
    summary: string;
    backgroundImage: StaticImageData;
    ctaLabel: string;
    ctaPrefill: string;
    steps: readonly TravelProcessStep[];
    stats: readonly TravelStatItem[];
    registrationsLabel: string;
    registrations: readonly string[];
  };
  reviewsChapter: {
    chapterLabel: string;
    heading: string;
    summary: string;
    allReviewsLabel: string;
    allReviewsHref: string;
  };
  faqChapter: {
    chapterLabel: string;
    heading: string;
    summary: string;
    items: readonly FaqItem[];
  };
  finalCta: {
    eyebrow: string;
    heading: string;
    summary: string;
    primaryCtaLabel: string;
    primaryCtaPrefill: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    officeHoursNote: string;
  };
}
