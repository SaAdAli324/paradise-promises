import { getAllFormationServices } from "@/content/formation/services-data";
import heroRiyadhDaylight from "@/public/images/formation/hero-riyadh-daylight.jpg";
import heroSaudiBusinessPlaza from "@/public/images/formation/hero-saudi-business-plaza.jpg";
import type { FaqItem } from "@/types/formation";
import type {
  ComparisonFeatureRow,
  FormationPageHeroData,
  PackageTierItem,
  PricingServiceRow,
} from "@/types/formation-pages";

export interface PricingPageData {
  hero: FormationPageHeroData;
  howWePrice: {
    eyebrow: string;
    heading: string;
    paragraphs: readonly string[];
    principles: readonly { title: string; description: string }[];
  };
  priceSummaryHeading: {
    eyebrow: string;
    heading: string;
    intro: string;
    rows: readonly PricingServiceRow[];
  };
  includedVsExtra: {
    eyebrow: string;
    heading: string;
    includedTitle: string;
    includedItems: readonly string[];
    extraTitle: string;
    extraItems: readonly string[];
  };
  governmentFees: {
    eyebrow: string;
    heading: string;
    description: string;
    points: readonly string[];
  };
  faqs: readonly FaqItem[];
}

export interface PackagesPageData {
  hero: FormationPageHeroData;
  tiers: readonly PackageTierItem[];
  comparisonRows: readonly ComparisonFeatureRow[];
  addOnsHeading: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: readonly { title: string; scope: string; feeDisplay: string }[];
  };
  faqs: readonly FaqItem[];
}

const pricingData: PricingPageData = {
  hero: {
    eyebrow: "Transparent Pricing Structure",
    title: "Clear advisory quotes with government fees separated",
    summary:
      "Every company setup depends on shareholder structure, license type, and attestation volume. We provide a written itemized fee schedule before work begins.",
    ctaLabel: "Request a written quote",
    ctaHref: "/formation/contact",
    backgroundPhoto: heroRiyadhDaylight,
  },
  howWePrice: {
    eyebrow: "How We Price Our Work",
    heading: "Scoped accurately to your structure—never surprise add-ons",
    paragraphs: [
      "Saudi formation requirements vary significantly depending on whether you are incorporating a 100% foreign subsidiary, an entrepreneurial venture, a joint venture, or a sector-regulated license such as TGA or Trading.",
      "After reviewing your business activity and document list during your initial consultation, we issue a single written proposal separating Paradise Formations advisory fees from official Saudi ministry charges.",
    ],
    principles: [
      {
        title: "Fixed milestone advisory fees",
        description:
          "Confirmed upfront in writing once shareholder count and license track are clear.",
      },
      {
        title: "Pass-through official receipts",
        description:
          "Ministry, CR, Chamber, and portal charges are settled directly at official Saudi government tariffs.",
      },
      {
        title: "Optional retainer modules",
        description:
          "Engage PRO, accounting, or payroll retainers only if and when your Saudi team scales.",
      },
    ],
  },
  priceSummaryHeading: {
    eyebrow: "Service Fee Overview",
    heading: "Advisory schedule by service",
    intro:
      "Client-approved standard fee tiers can be listed here; meanwhile, request a tailored written quote based on your entity details.",
    rows: getAllFormationServices().map((service) => {
      const hasPublishedPackage =
        service.slug === "company-formation" || service.slug === "llc-formation";
      return {
        slug: service.slug,
        serviceTitle: service.title,
        summary: service.shortSummary,
        feeDisplay: hasPublishedPackage
          ? "Packages from SAR 23,000 (Excl. VAT)"
          : "Contact for a written quote",
        scopeNote: hasPublishedPackage
          ? "Services (23k), Trade (32k) & Entrepreneur (35k) packages"
          : "Confirmed after initial consultation & document review",
      };
    }),
  },
  includedVsExtra: {
    eyebrow: "Scope Clarity",
    heading: "What is included in standard advisory vs. external costs",
    includedTitle: "Included in Advisory Coordination",
    includedItems: [
      "Pre-filing ISIC code alignment and MISA license route review.",
      "Document checklist and format check prior to home-country attestation.",
      "Filing and status tracking across MISA and Ministry of Commerce portals.",
      "Drafting coordination for Articles of Association and Chamber activation.",
      "Dedicated coordinator updates through registration completion.",
    ],
    extraTitle: "External / Third-Party Costs (Billed Separately)",
    extraItems: [
      "Official MISA licensing, CR, and Chamber of Commerce government fees.",
      "Saudi Embassy, MOFA, and home-country Chamber legal attestation charges.",
      "Certified legal Arabic translation where documents require translation.",
      "Commercial office lease or serviced-office National Address contracts.",
      "Visa medicals, insurance, and third-party external SOCPA audit fees.",
    ],
  },
  governmentFees: {
    eyebrow: "Important Note",
    heading: "Saudi government fees are paid separately",
    description:
      "Official statutory fees charged by MISA, the Ministry of Commerce, ZATCA, Chamber of Commerce, Absher, Qiwa, and diplomatic embassies are set by Saudi authorities and can vary by entity duration, capital, and license class.",
    points: [
      "We outline known statutory fee categories alongside your advisory quote before starting.",
      "Government portal invoices (SADAD bills) are shared transparently directly from portal outputs.",
      "Standard company formation package rates (SAR 23,000 to SAR 35,000, excl. VAT) are published on our Packages page; standalone retainers and regulated sector approvals are quoted in writing.",
    ],
  },
  faqs: [
    {
      id: "prc-1",
      question: "Why don't you display a single flat fee covering every setup?",
      answer:
        "A 100% foreign services LLC, a multi-shareholder trading entity, and a regulated transport company carry very different filing steps, translations, and authority checks. Quoting after reviewing your profile avoids hidden surcharges later.",
    },
    {
      id: "prc-2",
      question: "Are MISA government fees included inside advisory fees?",
      answer:
        "No. Official MISA, CR, Chamber, and visa fees are external Saudi government charges settled separately at official statutory rates.",
    },
    {
      id: "prc-3",
      question: "Do we pay advisory fees upfront all at once?",
      answer:
        "Written proposals clearly outline stage-based milestone payment terms aligned with filing progress.",
    },
  ],
};

const packagesData: PackagesPageData = {
  hero: {
    eyebrow: "Formation Packages",
    title: "Clear Saudi company formation packages by MISA license track",
    summary:
      "Compare our Services, Trade, and Entrepreneur formation packages—each structured for end-to-end remote incorporation, government portal activation, GM residency coordination, and corporate banking support.",
    ctaLabel: "Book a package consultation",
    ctaHref: "/formation/contact",
    backgroundPhoto: heroSaudiBusinessPlaza,
  },
  tiers: [
    {
      id: "tier-services",
      name: "Services License Package",
      eligibilityTag: "1 Parent Company · Audit + Attestation",
      priceDisplay: "SAR 23,000",
      priceNote: "Excl. 15% VAT",
      summary:
        "Complete remote Saudi LLC formation for international service companies opening a 100% foreign-owned subsidiary supported by one parent company with audited accounts and legal attestations.",
      highlights: [
        "1-Year MISA Services Investment License",
        "Trade name reservation, local Articles of Association & CR certificate",
        "National Address & Chamber of Commerce account activation",
        "MHRSD, GOSI, Qiwa, Muqeem & Absher portal registrations",
        "GM visa, medical check-up, health insurance & Iqama coordination (visa & transfer levies excluded)",
        "Corporate bank account opening assistance",
      ],
      ctaLabel: "Choose Services Package",
      ctaHref: "/formation/contact",
    },
    {
      id: "tier-trade",
      name: "Trade License Package",
      eligibilityTag: "1 Parent + 2 Supported Companies · Audit + Attestation",
      priceDisplay: "SAR 32,000",
      priceNote: "Excl. 15% VAT",
      summary:
        "Comprehensive commercial trading entity formation covering one parent company and two supporting corporate entities with audited financials and attested documents.",
      featured: true,
      highlights: [
        "1-Year MISA Commercial Trading License",
        "Trade name reservation, local Articles of Association & CR certificate",
        "National Address & Chamber of Commerce account activation",
        "MHRSD, GOSI, Qiwa, Muqeem & Absher portal registrations",
        "GM visa, medical check-up, health insurance & Iqama coordination (visa & transfer levies excluded)",
        "Corporate bank account opening assistance",
      ],
      ctaLabel: "Choose Trade Package",
      ctaHref: "/formation/contact",
    },
    {
      id: "tier-entrepreneur",
      name: "Entrepreneur License Package",
      eligibilityTag: "No Foreign Parent Company Required",
      priceDisplay: "SAR 35,000",
      priceNote: "Excl. 15% VAT",
      summary:
        "Turnkey Saudi market-entry package tailored for innovative startups and technology founders incorporating without an existing foreign parent company.",
      highlights: [
        "1-Year MISA Entrepreneur Investment License",
        "Trade name reservation, local Articles of Association & CR certificate",
        "National Address & Chamber of Commerce account activation",
        "MHRSD, GOSI, Qiwa, Muqeem & Absher portal registrations",
        "GM visa, medical check-up, health insurance & Iqama coordination (visa & transfer levies excluded)",
        "Corporate bank account opening assistance",
      ],
      ctaLabel: "Choose Entrepreneur Package",
      ctaHref: "/formation/contact",
    },
  ],
  comparisonRows: [
    {
      feature: "Package Rate (Excl. 15% VAT)",
      tiers: {
        "tier-services": "SAR 23,000",
        "tier-trade": "SAR 32,000",
        "tier-entrepreneur": "SAR 35,000",
      },
    },
    {
      feature: "Corporate Parent Requirement",
      tiers: {
        "tier-services": "1 Parent (Audit + Attestation)",
        "tier-trade": "1 Parent + 2 Supported Companies",
        "tier-entrepreneur": "No Parent Required",
      },
    },
    {
      feature: "1-Year MISA Investment License",
      tiers: {
        "tier-services": "Services License",
        "tier-trade": "Commercial Trading License",
        "tier-entrepreneur": "Entrepreneur License",
      },
    },
    {
      feature: "CR Certificate, Name Reservation & Local AoA",
      tiers: {
        "tier-services": "Included",
        "tier-trade": "Included",
        "tier-entrepreneur": "Included",
      },
    },
    {
      feature: "National Address & Chamber of Commerce",
      tiers: {
        "tier-services": "Included",
        "tier-trade": "Included",
        "tier-entrepreneur": "Included",
      },
    },
    {
      feature: "MHRSD, GOSI, Qiwa, Muqeem & Absher Portals",
      tiers: {
        "tier-services": "Included",
        "tier-trade": "Included",
        "tier-entrepreneur": "Included",
      },
    },
    {
      feature: "GM Visa, Medical, Health Insurance & Iqama Support",
      tiers: {
        "tier-services": "Included (excl. visa/transfer fees)",
        "tier-trade": "Included (excl. visa/transfer fees)",
        "tier-entrepreneur": "Included (excl. visa/transfer fees)",
      },
    },
    {
      feature: "Corporate Bank Account Opening Assistance",
      tiers: {
        "tier-services": "Included",
        "tier-trade": "Included",
        "tier-entrepreneur": "Included",
      },
    },
  ],
  addOnsHeading: {
    eyebrow: "Optional Add-Ons",
    heading: "Modular support available with any package",
    intro:
      "Add specialized modules only where your company structure or sector regulator requires them.",
    items: [
      {
        title: "Interim General Manager Bridge",
        scope:
          "Scoped transitional resident GM mandate while permanent leadership completes relocation.",
        feeDisplay: "Quoted by duration",
      },
      {
        title: "Sector Ministry Permitting",
        scope:
          "Additional filings for TGA transport, REGA real estate, MIMR industrial/mining, or MEWA.",
        feeDisplay: "Quoted by regulator",
      },
      {
        title: "Certified Arabic Translation & Attestation Support",
        scope:
          "Coordinating accredited translation and local Ministry of Foreign Affairs certifications.",
        feeDisplay: "Quoted by page count",
      },
      {
        title: "Additional Employee Visa & Iqama Batches",
        scope:
          "End-to-end Qiwa quota, work permit, arrival medical, and Iqama processing per employee.",
        feeDisplay: "Quoted per applicant",
      },
    ],
  },
  faqs: [
    {
      id: "pkg-1",
      question: "Are VAT and GM visa transfer levies included in the package prices?",
      answer:
        "All three package totals—SAR 23,000, SAR 32,000, and SAR 35,000—are stated excluding 15% Saudi VAT. GM visa, medical, insurance, and Iqama coordination is included, while official visa issuance or Iqama transfer levies are settled separately.",
    },
    {
      id: "pkg-2",
      question: "How do I choose between Services, Trade, and Entrepreneur packages?",
      answer:
        "Choose Services (SAR 23,000) for consulting or service subsidiaries backed by one audited foreign parent, Trade (SAR 32,000) for commercial trading entities backed by one parent plus two supporting companies, or Entrepreneur (SAR 35,000) for qualifying startups incorporating without a parent company.",
    },
    {
      id: "pkg-3",
      question: "Can we add ongoing PRO, accounting, or sector permits after setup?",
      answer:
        "Yes. Optional add-on modules—including Interim General Manager coverage, sector regulator permits (TGA, REGA, MIMR), certified translation, and monthly PRO/accounting retainers—can be attached to any package.",
    },
  ],
};

export function getFormationPricingData(): PricingPageData {
  return pricingData;
}

export function getFormationPackagesData(): PackagesPageData {
  return packagesData;
}
