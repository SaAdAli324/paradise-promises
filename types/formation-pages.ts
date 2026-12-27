import type { StaticImageData } from "next/image";
import type {
  FaqItem,
  FormationIconKey,
  MetricItem,
  NumberedPoint,
} from "@/types/formation";

import type { BreadcrumbLinkItem } from "@/types/common";

export type { BreadcrumbLinkItem };

export interface PageHeroMetaPill {
  label: string;
  value: string;
}

export interface FormationPageHeroData {
  eyebrow: string;
  title: string;
  summary: string;
  ctaLabel?: string;
  ctaHref?: string;
  whatsappLabel?: string;
  whatsappPrefill?: string;
  backgroundPhoto?: StaticImageData;
  metaPills?: readonly PageHeroMetaPill[];
}

export interface ServiceTimeCostBlock {
  timelineLabel: string;
  timelineNote: string;
  pricingLabel: string;
  pricingNote: string;
  governmentFeesNote: string;
}

export interface FormationServiceDetail {
  slug: string;
  title: string;
  shortSummary: string;
  icon: FormationIconKey;
  featured?: boolean;
  whatItIs: string;
  whoNeedsIt: readonly string[];
  whatsIncluded: readonly NumberedPoint[];
  steps: readonly NumberedPoint[];
  documentsRequired: readonly string[];
  timeAndCost: ServiceTimeCostBlock;
  faqs: readonly FaqItem[];
  relatedSlugs: readonly string[];
}

export interface FormationLicenseDetail {
  slug: string;
  title: string;
  shortSummary: string;
  icon: FormationIconKey;
  featured?: boolean;
  whatItIs: string;
  issuingAuthority: string;
  authoritySummary: string;
  whoCanApply: readonly string[];
  allowedActivities: readonly string[];
  requirements: readonly string[];
  documentsNeeded: readonly string[];
  steps: readonly NumberedPoint[];
  timeAndCost: ServiceTimeCostBlock;
  typicalTimelineNote: string;
  whoItSuitsShort: string;
  faqs: readonly FaqItem[];
  relatedSlugs: readonly string[];
}

export interface TeamMemberSlot {
  id: string;
  name: string;
  role: string;
  bioSlot: string;
  photo?: StaticImageData;
  photoPlaceholderLabel: string;
}

export interface FormationAboutData {
  hero: FormationPageHeroData;
  story: {
    eyebrow: string;
    heading: string;
    paragraphs: readonly string[];
    photo: StaticImageData;
    photoAlt: string;
    photoCaption: string;
  };
  missionVision: {
    missionLabel: string;
    missionText: string;
    visionLabel: string;
    visionText: string;
  };
  values: {
    eyebrow: string;
    heading: string;
    items: readonly NumberedPoint[];
  };
  team: {
    eyebrow: string;
    heading: string;
    intro: string;
    members: readonly TeamMemberSlot[];
  };
  keyNumbers: {
    eyebrow: string;
    heading: string;
    note: string;
    items: readonly MetricItem[];
  };
  approvals: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: readonly { name: string; role: string; icon: FormationIconKey }[];
  };
}

export interface PricingServiceRow {
  slug: string;
  serviceTitle: string;
  summary: string;
  feeDisplay: string;
  scopeNote: string;
}

export interface PackageTierItem {
  id: string;
  name: string;
  eligibilityTag?: string;
  priceDisplay: string;
  priceNote?: string;
  summary: string;
  featured?: boolean;
  highlights: readonly string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface ComparisonFeatureRow {
  feature: string;
  tiers: Record<string, string>;
}

export interface ClientCaseStorySlot {
  id: string;
  sectorLabel: string;
  clientLabel: string;
  challenge: string;
  whatWeDid: string;
  result: string;
}

export interface FormationGalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image?: StaticImageData;
  alt: string;
  placeholderLabel: string;
}

export interface FormationBlogPost {
  slug: string;
  title: string;
  category: string;
  readingTime: string;
  publishedLabel: string;
  authorName: string;
  authorRole: string;
  authorPhoto?: StaticImageData;
  summary: string;
  featured?: boolean;
  sections: readonly { heading: string; paragraphs: readonly string[] }[];
  relatedSlugs: readonly string[];
}

export interface FormationLegalDocument {
  slug: string;
  eyebrow: string;
  title: string;
  summary: string;
  noticeBanner?: string;
  sections: readonly {
    heading: string;
    paragraphs: readonly string[];
    bullets?: readonly string[];
  }[];
}
