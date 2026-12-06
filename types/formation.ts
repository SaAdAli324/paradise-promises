import type { StaticImageData } from "next/image";

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface NavDropdownGroup {
  id: "services" | "licenses";
  label: string;
  items: readonly NavLinkItem[];
}

export interface FormationNavigationData {
  topBarCtaLabel: string;
  topBarCtaHref: string;
  gatewayReturnLabel: string;
  gatewayReturnHref: string;
  headerCtaLabel: string;
  headerCtaHref: string;
  primaryLinks: readonly NavLinkItem[];
  servicesDropdown: NavDropdownGroup;
  licensesDropdown: NavDropdownGroup;
  footerTagline: string;
  footerLicenseHeading: string;
  footerServicesHeading: string;
  footerContactHeading: string;
  footerLegalLinks: readonly NavLinkItem[];
}

export type FormationIconKey =
  | "landmark"
  | "file-check"
  | "stamp"
  | "receipt"
  | "shield-check"
  | "building-2"
  | "award"
  | "id-card"
  | "users"
  | "calculator"
  | "briefcase"
  | "message-square"
  | "compass"
  | "folder-check"
  | "send"
  | "key-round"
  | "package"
  | "cpu"
  | "hard-hat"
  | "truck"
  | "stethoscope"
  | "utensils"
  | "factory"
  | "building"
  | "graduation-cap"
  | "globe-2"
  | "trending-up"
  | "badge-check"
  | "user-check"
  | "scale";

export interface MetricItem {
  value: string;
  label: string;
  sourceNote?: string;
}

export interface AuthorityPortalItem {
  name: string;
  subtitle: string;
  icon: FormationIconKey;
}

export interface HeroSlide {
  image: StaticImageData;
  alt: string;
}

export interface NumberedPoint {
  number?: string;
  title: string;
  description?: string;
  icon?: FormationIconKey;
}

export interface ServiceCardItem extends NumberedPoint {
  description: string;
  href: string;
  icon: FormationIconKey;
  featured?: boolean;
}

export interface IndustryItem {
  name: string;
  icon: FormationIconKey;
}

export interface TestimonialItem {
  id: string;
  ratingLabel: string;
  ratingValue: number;
  icon?: FormationIconKey;
  quote: string;
  photoLabel: string;
  clientName: string;
  clientRole: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FormationHomeData {
  hero: {
    label: string;
    heading: string;
    paragraph: string;
    whatsappCtaLabel: string;
    whatsappPrefillMessage: string;
    secondaryCtaLabel?: string;
    secondaryCtaHref?: string;
    trustBadges: readonly string[];
    slides: readonly HeroSlide[];
    photoPlaceholderLabel: string;
    approvalsHeading: string;
    authorityPortals: readonly AuthorityPortalItem[];
  };
  aboutMission: {
    label: string;
    regionLabel: string;
    photoCaption: string;
    heading: string;
    missionStatement: string;
    photo?: StaticImageData;
    photoAlt?: string;
    photoPlaceholderLabel: string;
    metrics: readonly [MetricItem, MetricItem];
    aboutLinkLabel: string;
    aboutLinkHref: string;
  };
  introVision: {
    label: string;
    heading: string;
    paragraph?: string;
    visionLabel: string;
    visionStatement: string;
    keyPoints: readonly NumberedPoint[];
  };
  services: {
    label: string;
    heading: string;
    intro?: string;
    cardCtaLabel: string;
    viewAllLabel: string;
    viewAllHref: string;
    items: readonly ServiceCardItem[];
  };
  process: {
    label: string;
    heading: string;
    backgroundPhoto?: StaticImageData;
    steps: readonly NumberedPoint[];
  };
  industries: {
    label: string;
    heading: string;
    intro?: string;
    industries: readonly IndustryItem[];
    countriesHeading: string;
    countries: readonly string[];
    photo?: StaticImageData;
    photoAlt?: string;
    photoPlaceholderLabel: string;
    completionTimeLabel: string;
    completionTimeValue: string;
    completionTimeNote?: string;
  };
  whyChooseUs: {
    label: string;
    heading: string;
    intro?: string;
    reasons: readonly NumberedPoint[];
    ctaLabel: string;
    ctaHref: string;
  };
  vision2030: {
    label: string;
    heading: string;
    paragraph: string;
    backgroundPhoto?: StaticImageData;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    pillars: readonly NumberedPoint[];
    statistics: readonly MetricItem[];
  };
  testimonials: {
    label: string;
    heading: string;
    intro?: string;
    items: readonly TestimonialItem[];
  };
  faq: {
    label: string;
    heading: string;
    intro?: string;
    items: readonly FaqItem[];
    photo?: StaticImageData;
    photoAlt?: string;
    photoPlaceholderLabel: string;
    helpBoxHeading: string;
    helpBoxBody?: string;
    helpBoxCtaLabel: string;
    helpBoxCtaHref: string;
  };
  finalCta: {
    label: string;
    heading: string;
    summaryLine: string;
    ctaLabel: string;
    ctaHref: string;
    whatsappCtaLabel: string;
    whatsappPrefillMessage: string;
    backgroundPhoto?: StaticImageData;
  };
}
