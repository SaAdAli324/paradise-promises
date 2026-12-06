import { coreServicesData } from "@/content/formation/services-core-data";
import { operationsServicesData } from "@/content/formation/services-operations-data";
import { sectorServicesData } from "@/content/formation/services-sector-data";
import heroRiyadhKingFahdRoad from "@/public/images/formation/hero-riyadh-king-fahd-road.jpg";
import type { FaqItem } from "@/types/formation";
import type {
  FormationPageHeroData,
  FormationServiceDetail,
} from "@/types/formation-pages";

const allFormationServices: readonly FormationServiceDetail[] = [
  ...coreServicesData,
  ...operationsServicesData,
  ...sectorServicesData,
];

/** Legacy slugs still linked on the untouched homepage; redirected to canonical routes. */
export const SERVICE_SLUG_REDIRECTS: Readonly<Record<string, string>> = {
  licensing: "/formation/licenses",
  "pro-and-visas": "/formation/services/pro-services",
  "accounting-and-compliance": "/formation/services/accountancy-and-bookkeeping",
};

export interface ServicesOverviewData {
  hero: FormationPageHeroData;
  intro: {
    eyebrow: string;
    heading: string;
    paragraphs: readonly string[];
  };
  helpBlock: {
    eyebrow: string;
    heading: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
  faqs: readonly FaqItem[];
}

export const servicesOverviewData: ServicesOverviewData = {
  hero: {
    eyebrow: "Our Services",
    title: "Every stage of Saudi company formation and compliance",
    summary:
      "Sixteen structured advisory services covering MISA licensing, LLC setup, sector permits (Transport, Real Estate, Balady, Travel & Tour), PRO, HR, payroll, corporate banking readiness, and ongoing governance.",
    ctaLabel: "Book a consultation",
    ctaHref: "/formation/contact",
    backgroundPhoto: heroRiyadhKingFahdRoad,
  },
  intro: {
    eyebrow: "Full Lifecycle Scope",
    heading: "Structured support from market entry to daily operations",
    paragraphs: [
      "Establishing an international business in Saudi Arabia requires coordinated execution across multiple government ministries—not isolated paperwork.",
      "Choose an individual service below to inspect included deliverables, required documents, process steps, and cost structure, or speak directly with our advisory desk for an integrated setup roadmap.",
    ],
  },
  helpBlock: {
    eyebrow: "Guidance",
    heading: "Not sure which service route you need?",
    description:
      "Share your business activity, ownership structure, and target launch plan. We will confirm which MISA license and formation services apply—and which ones you can skip.",
    ctaLabel: "Request tailored roadmap",
    ctaHref: "/formation/contact",
    secondaryLabel: "Explore startup packages",
    secondaryHref: "/formation/packages",
  },
  faqs: [
    {
      id: "svc-ov-1",
      question: "Can we engage Paradise Promises for a single service or full setup?",
      answer:
        "Both options are available. Foreign founders entering Saudi Arabia typically start with end-to-end formation, while existing entities often engage specific PRO, accounting, payroll, or compliance modules.",
    },
    {
      id: "svc-ov-2",
      question: "How are advisory fees and government portal fees handled?",
      answer:
        "Advisory scope is quoted clearly in writing beforehand. Official Saudi ministry, MISA, Chamber, tax, and attestation charges are itemized separately at official receipts.",
    },
    {
      id: "svc-ov-3",
      question: "Which Saudi cities do your services cover?",
      answer:
        "Our team is based in Madinah and coordinates electronic ministry registrations across all Saudi regions, including Riyadh, Jeddah, Madinah, and Dammam.",
    },
  ],
};

export function getAllFormationServices(): readonly FormationServiceDetail[] {
  return allFormationServices;
}

export function getAllFormationServiceSlugs(): string[] {
  return allFormationServices.map((service) => service.slug);
}

export function getFormationServiceBySlug(
  slug: string
): FormationServiceDetail | undefined {
  return allFormationServices.find((service) => service.slug === slug);
}

export function getRelatedFormationServices(
  slugs: readonly string[]
): readonly FormationServiceDetail[] {
  return slugs
    .map((slug) => getFormationServiceBySlug(slug))
    .filter((item): item is FormationServiceDetail => Boolean(item));
}
