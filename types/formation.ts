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
  footerCopyrightNote: string;
}

export interface MetricItem {
  value: string;
  label: string;
  sourceNote?: string;
}

export interface NumberedPoint {
  number: string;
  title: string;
  description: string;
}

export interface ServiceCardItem extends NumberedPoint {
  href: string;
}

export interface TestimonialItem {
  id: string;
  ratingLabel: string;
  ratingValue: number;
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
    trustBadges: readonly string[];
    photoPlaceholderLabel: string;
    approvalsHeading: string;
    approvalLogos: readonly string[];
  };
  aboutMission: {
    label: string;
    heading: string;
    missionStatement: string;
    photoPlaceholderLabel: string;
    metrics: readonly [MetricItem, MetricItem];
    aboutLinkLabel: string;
    aboutLinkHref: string;
  };
  introVision: {
    label: string;
    heading: string;
    paragraph: string;
    visionLabel: string;
    visionStatement: string;
    keyPoints: readonly NumberedPoint[];
  };
  services: {
    label: string;
    heading: string;
    intro: string;
    viewAllLabel: string;
    viewAllHref: string;
    items: readonly ServiceCardItem[];
  };
  process: {
    label: string;
    heading: string;
    steps: readonly NumberedPoint[];
  };
  industries: {
    label: string;
    heading: string;
    intro: string;
    industries: readonly string[];
    countriesHeading: string;
    countries: readonly string[];
    photoPlaceholderLabel: string;
    completionTimeLabel: string;
    completionTimeValue: string;
    completionTimeNote: string;
  };
  whyChooseUs: {
    label: string;
    heading: string;
    intro: string;
    reasons: readonly NumberedPoint[];
    ctaLabel: string;
    ctaHref: string;
  };
  vision2030: {
    label: string;
    heading: string;
    paragraph: string;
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
    intro: string;
    items: readonly TestimonialItem[];
  };
  faq: {
    label: string;
    heading: string;
    intro: string;
    items: readonly FaqItem[];
    photoPlaceholderLabel: string;
    helpBoxHeading: string;
    helpBoxBody: string;
    helpBoxCtaLabel: string;
    helpBoxCtaHref: string;
  };
  finalCta: {
    heading: string;
    summaryLine: string;
    ctaLabel: string;
    ctaHref: string;
  };
}
