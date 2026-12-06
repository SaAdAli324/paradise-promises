import { coreLicensesData } from "@/content/formation/licenses-core-data";
import { sectorLicensesData } from "@/content/formation/licenses-sector-data";
import heroSaudiBusinessPlaza from "@/public/images/formation/hero-saudi-business-plaza.jpg";
import type { FaqItem } from "@/types/formation";
import type {
  FormationLicenseDetail,
  FormationPageHeroData,
} from "@/types/formation-pages";

const allFormationLicenses: readonly FormationLicenseDetail[] = [
  ...coreLicensesData,
  ...sectorLicensesData,
];

export interface LicensesOverviewData {
  hero: FormationPageHeroData;
  intro: {
    eyebrow: string;
    heading: string;
    paragraphs: readonly string[];
  };
  faqs: readonly FaqItem[];
}

export const licensesOverviewData: LicensesOverviewData = {
  hero: {
    eyebrow: "Saudi Business Licensing",
    title: "Choose the right Saudi MISA and sector license",
    summary:
      "Understand MISA investment licenses, sector-specific regulatory approvals, eligible activities, and document requirements before filing.",
    ctaLabel: "Confirm license eligibility",
    ctaHref: "/formation/contact",
    backgroundPhoto: heroSaudiBusinessPlaza,
  },
  intro: {
    eyebrow: "How to Choose",
    heading: "Matching your commercial activity to the right authority route",
    paragraphs: [
      "Your Saudi license category determines ownership percentages, parent-company documentation thresholds, minimum compliance criteria, and whether additional sector approvals (such as TGA, REGA, MIMR, or MEWA) are required alongside MISA.",
      "Review all ten license guides below or compare issuing authorities, typical suitability, and onboarding milestones side by side.",
    ],
  },
  faqs: [
    {
      id: "lic-ov-1",
      question: "How do I know which MISA license category fits my business?",
      answer:
        "We start from the exact commercial activities your company invoices for and match them against official ISIC4 lists—confirming whether Services, Trading, Industrial, Entrepreneurial, or sector-regulated licensing applies.",
    },
    {
      id: "lic-ov-2",
      question: "Can one company hold multiple business activities under a MISA license?",
      answer:
        "Compatible ISIC codes within the same broad category can typically sit under one Commercial Registration, while crossing into distinct regulated domains (such as manufacturing alongside trading) follows specific MISA rules.",
    },
    {
      id: "lic-ov-3",
      question: "What happens if we select the wrong activity or license initially?",
      answer:
        "Changing license category after setup often requires formal MISA amendments, Articles of Association updates, and bank KYC re-verification. Confirming activity alignment upfront prevents costly rework.",
    },
  ],
};

export function getAllFormationLicenses(): readonly FormationLicenseDetail[] {
  return allFormationLicenses;
}

export function getAllFormationLicenseSlugs(): string[] {
  return allFormationLicenses.map((license) => license.slug);
}

export function getFormationLicenseBySlug(
  slug: string
): FormationLicenseDetail | undefined {
  return allFormationLicenses.find((license) => license.slug === slug);
}

export function getRelatedFormationLicenses(
  slugs: readonly string[]
): readonly FormationLicenseDetail[] {
  return slugs
    .map((slug) => getFormationLicenseBySlug(slug))
    .filter((item): item is FormationLicenseDetail => Boolean(item));
}
