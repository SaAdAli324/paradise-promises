import type { StaticImageData } from "next/image";
import alFalahHorizonLogo from "@/public/images/our client logo/WhatsApp Image 2026-12-13 at 6.17.54 PM.jpeg";
import alKiswatAlManarLogo from "@/public/images/our client logo/WhatsApp Image 2026-11-30 at 8.49.49 PM.jpeg";
import edenAlAfnanLogo from "@/public/images/our client logo/WhatsApp Image 2026-12-06 at 8.42.18 PM.jpeg";
import faqDealSigning from "@/public/images/formation/faq-deal-signing.jpg";
import heroExecutiveHandshakeDaylight from "@/public/images/formation/hero-executive-handshake-daylight.jpg";
import heroRiyadhDaylight from "@/public/images/formation/hero-riyadh-daylight.jpg";
import heroSaudiBusinessPlaza from "@/public/images/formation/hero-saudi-business-plaza.jpg";
import industriesSaudiBoulevard from "@/public/images/formation/industries-saudi-boulevard.jpg";
import madinahExecutiveOffice from "@/public/images/gallery/WhatsApp Image 2026-12-13 at 6.17.26 PM.jpeg";
import madinahOfficeReception from "@/public/images/gallery/WhatsApp Image 2026-12-13 at 6.17.24 PM.jpeg";
import whoWeArePartnership from "@/public/images/formation/who-we-are-partnership.jpg";
import type { TestimonialItem } from "@/types/formation";
import type {
  ClientCaseStorySlot,
  FormationGalleryItem,
  FormationPageHeroData,
} from "@/types/formation-pages";

export interface ClientLogoSlotItem {
  id: string;
  label: string;
  sectorHint: string;
  logo?: StaticImageData;
  logoAlt?: string;
  trimEdge?: boolean;
}

export interface ClientsPageData {
  hero: FormationPageHeroData;
  logoGrid: {
    eyebrow: string;
    heading: string;
    note: string;
    slots: readonly ClientLogoSlotItem[];
  };
  caseStories: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: readonly ClientCaseStorySlot[];
  };
  testimonials: {
    eyebrow: string;
    heading: string;
    note: string;
    items: readonly TestimonialItem[];
  };
}

export interface GalleryPageData {
  hero: FormationPageHeroData;
  categories: readonly string[];
  items: readonly FormationGalleryItem[];
}

export const verifiedClientReviews: readonly TestimonialItem[] = [
  {
    id: "review-khamosh-musafir",
    ratingLabel: "Recommended on Facebook",
    ratingValue: 0,
    icon: "badge-check",
    quote:
      "Really happy with the service from Paradise Formations! The team was friendly, professional, and very helpful throughout the process. I'd definitely recommend them to anyone looking to set up a business in Saudi Arabia.",
    photoLabel: "Khamosh Musafir",
    clientName: "Khamosh Musafir",
    clientRole: "Verified Facebook Review · 12 Oct",
  },
  {
    id: "review-sonia-warriach",
    ratingLabel: "Recommended on Facebook",
    ratingValue: 0,
    icon: "badge-check",
    quote:
      "Great service, very helpful and professional. Highly recommend Paradise Formations for business setup in Saudi Arabia.",
    photoLabel: "Sonia Warriach",
    clientName: "Sonia Warriach",
    clientRole: "Verified Facebook Review · 26 Sep",
  },
];

const clientsData: ClientsPageData = {
  hero: {
    eyebrow: "Client Engagements",
    title: "Advisory partnerships across international market entry",
    summary:
      "Every client name, logo, project outcome, and testimonial displayed here is published strictly with documented client permission.",
    ctaLabel: "Discuss your project",
    ctaHref: "/formation/contact",
    backgroundPhoto: heroExecutiveHandshakeDaylight,
  },
  logoGrid: {
    eyebrow: "Authorized Client Logos",
    heading: "Companies we have advised",
    note: "Every client brand mark displayed below is published with documented client permission. Additional client logos are added as written publication releases are confirmed.",
    slots: [
      {
        id: "al-kiswat-al-manar",
        label: "Al Kiswat Al Manar",
        sectorHint: "Travel, Services & Hospitality",
        logo: alKiswatAlManarLogo,
        logoAlt: "Al Kiswat Al Manar — Travel, Services & Hospitality logo",
      },
      {
        id: "eden-al-afnan",
        label: "Eden Al Afnan",
        sectorHint: "Saudi Corporate Client",
        logo: edenAlAfnanLogo,
        logoAlt: "Eden Al Afnan corporate logo",
      },
      {
        id: "al-falah-horizon",
        label: "Al Falah Horizon",
        sectorHint: "Saudi Corporate Client",
        logo: alFalahHorizonLogo,
        logoAlt: "Al Falah Horizon corporate logo",
        trimEdge: true,
      },
    ],
  },
  caseStories: {
    eyebrow: "Common Formation Scenarios",
    heading: "How we resolve recurring Saudi market-entry challenges",
    intro:
      "International and Pakistani founders frequently run into connected regulatory bottlenecks across MISA, corporate banking, and labor portals. Here is how our advisory process addresses the three most common setup obstacles.",
    items: [
      {
        id: "case-misa-attestation",
        sectorLabel: "MISA Licensing & Legalization",
        clientLabel: "Foreign Parent Subsidiary Setup",
        challenge:
          "Foreign parent companies routinely face MISA rejections caused by mismatched English-to-Arabic company transliterations, incomplete home-country MOFA and Saudi Embassy attestations, or restricted ISIC4 activity codes that trigger unexpected capital or local-partner thresholds.",
        whatWeDid:
          "We verify every ISIC4 activity code against MISA's Excluded Activities List upfront, audit parent incorporation certificates and audited financials before embassy legalization, and coordinate certified Arabic translation prior to filing MISA and Ministry of Commerce CR.",
        result:
          "A clean first-pass MISA and Commercial Registration filing that avoids repeated embassy legalization cycles, lapsed fee windows, and costly post-setup activity amendments.",
      },
      {
        id: "case-bank-kyc-gm",
        sectorLabel: "Banking Readiness & Residency",
        clientLabel: "Cross-Border LLC Operational Launch",
        challenge:
          "Opening a Saudi corporate bank account is often the longest delay after CR issuance. Local banks enforce strict Ultimate Beneficial Ownership (UBO) checks, scrutinize signatory powers inside the Articles of Association, and require an in-person resident General Manager with an active Iqama.",
        whatWeDid:
          "We align banking and signatory authority clauses inside the bilingual Articles of Association from day one, assemble the complete UBO and corporate KYC dossier in advance, and sequence GM investor visa, medical, and Iqama activation alongside SPL National Address.",
        result:
          "A bank-ready corporate file with compliant signatory authority and resident GM credentials so commercial banking and invoicing can proceed without structural amendments.",
      },
      {
        id: "case-portals-governance",
        sectorLabel: "Post-CR Portals & Governance",
        clientLabel: "Operating Saudi Entity Compliance",
        challenge:
          "Saudi government platforms—CR, ZATCA, GOSI, Qiwa, and Mudad—are tightly linked. Missing an annual CR confirmation, failing to align GOSI wages with Qiwa contracts, or delaying establishment files can trigger cascading suspensions across visas, payroll, and tax clearance.",
        whatWeDid:
          "We sequence establishment onboarding across ZATCA, GOSI, Qiwa, Muqeem, and Mudad WPS right after CR issuance, assign compliant portal administrators, and maintain a unified calendar covering VAT returns, Saudization (Nitaqat) ratios, and annual CR and MISA renewals.",
        result:
          "Continuous active standing across Saudi labor, tax, and commercial registries so hiring, monthly payroll runs, and contract renewals stay uninterrupted.",
      },
    ],
  },
  testimonials: {
    eyebrow: "Client Reviews",
    heading: "Verified client feedback",
    note: "Real client recommendations published on Paradise Formations' official Facebook page.",
    items: verifiedClientReviews,
  },
};

const galleryData: GalleryPageData = {
  hero: {
    eyebrow: "Gallery",
    title: "Our Madinah office and Saudi business districts",
    summary:
      "A visual overview of our Madinah advisory office, client consultation spaces, and the commercial districts where our clients operate across the Kingdom.",
    ctaLabel: "Visit or contact our office",
    ctaHref: "/formation/contact",
    backgroundPhoto: industriesSaudiBoulevard,
  },
  categories: [
    "All",
    "Madinah Office",
    "Advisory & Signing",
    "Business Districts",
  ],
  items: [
    {
      id: "gal-1",
      title: "Madinah Office Reception & Client Lounge",
      category: "Madinah Office",
      caption:
        "Client welcome area at our Madinah office — Suite No. 4, Mezzanine Floor, 7637 King Abdullah Branch Rd, Al Fath, Madinah.",
      image: madinahOfficeReception,
      alt: "Paradise Promises Madinah office reception lounge featuring backlit gold emblem, glass entry door, and client seating",
      placeholderLabel: "Madinah Office Reception",
    },
    {
      id: "gal-2",
      title: "Executive Advisory Office — Madinah",
      category: "Madinah Office",
      caption:
        "Private executive office where leadership reviews MISA licensing structures, entity documentation, and client setup roadmaps.",
      image: madinahExecutiveOffice,
      alt: "Executive desk inside the Paradise Promises Madinah office with General Manager nameplate, Saudi flag, and formal consultation setup",
      placeholderLabel: "Madinah Executive Office",
    },
    {
      id: "gal-3",
      title: "Corporate Advisory Suite",
      category: "Advisory & Signing",
      caption:
        "Structured one-on-one consultations covering MISA licensing pathways, entity options, and document attestation requirements.",
      image: whoWeArePartnership,
      alt: "Corporate advisor and international business founder shaking hands inside a sunlit Saudi boardroom",
      placeholderLabel: "Advisory Consultation",
    },
    {
      id: "gal-4",
      title: "Incorporation Paperwork Review",
      category: "Advisory & Signing",
      caption:
        "Careful pre-filing document verification across shareholder resolutions, AoA clauses, and translated certificates.",
      image: faqDealSigning,
      alt: "Founder reviewing and signing corporate formation papers across a walnut desk with an advisor",
      placeholderLabel: "Document Verification",
    },
    {
      id: "gal-5",
      title: "Riyadh Financial District Architecture",
      category: "Business Districts",
      caption:
        "Modern glass and limestone financial towers anchoring international headquarters and subsidiaries in Riyadh.",
      image: heroRiyadhDaylight,
      alt: "Sunlit Riyadh financial district towers in clear daytime sky",
      placeholderLabel: "Riyadh Towers",
    },
    {
      id: "gal-6",
      title: "Saudi Commercial Plaza",
      category: "Business Districts",
      caption:
        "Daylight commercial boulevards supporting enterprise, trading, and international service companies across the Kingdom.",
      image: heroSaudiBusinessPlaza,
      alt: "Palm-lined commercial plaza in Saudi Arabia with professionals outside modern limestone buildings",
      placeholderLabel: "Commercial Plaza",
    },
  ],
};

export function getFormationClientsData(): ClientsPageData {
  return clientsData;
}

export function getFormationGalleryData(): GalleryPageData {
  return galleryData;
}
