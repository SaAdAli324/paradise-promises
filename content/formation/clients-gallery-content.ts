import type { StaticImageData } from "next/image";
import alKiswatAlManarLogo from "@/public/images/our client logo/WhatsApp Image 2026-11-30 at 8.49.49 PM.jpeg";
import faqDealSigning from "@/public/images/formation/faq-deal-signing.jpg";
import heroExecutiveHandshakeDaylight from "@/public/images/formation/hero-executive-handshake-daylight.jpg";
import heroRiyadhDaylight from "@/public/images/formation/hero-riyadh-daylight.jpg";
import heroSaudiBusinessPlaza from "@/public/images/formation/hero-saudi-business-plaza.jpg";
import industriesSaudiBoulevard from "@/public/images/formation/industries-saudi-boulevard.jpg";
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
    id: "review-faizan",
    ratingLabel: "Verified WhatsApp Review",
    ratingValue: 0,
    icon: "message-square",
    quote:
      "Very good service. Next time when Allah wills and we come, I will contact you again and also if someone in my circle needs service! Thank you for replying promptly.",
    photoLabel: "Faizan",
    clientName: "Faizan",
    clientRole: "Verified Client · WhatsApp Review",
  },
  {
    id: "review-gazmend-ismail",
    ratingLabel: "Verified WhatsApp Review",
    ratingValue: 0,
    icon: "message-square",
    quote:
      "I would like to sincerely thank you. All the trips were excellently organized, and everything went perfectly. I will definitely recommend you to others. Once again, thank you very much for the excellent service and great cooperation!",
    photoLabel: "Gazmend Ismail",
    clientName: "Gazmend Ismail",
    clientRole: "Verified Client · WhatsApp Review",
  },
  {
    id: "review-international-client",
    ratingLabel: "Verified WhatsApp Review",
    ratingValue: 0,
    icon: "message-square",
    quote:
      "We have received the gift and are deeply touched. Your thoughtfulness and professionalism have made a real impression on us. Thank you so very much.",
    photoLabel: "Verified Client",
    clientName: "Verified International Client",
    clientRole: "Verified Client · WhatsApp Review",
  },
  {
    id: "review-bs-consulting",
    ratingLabel: "Verified WhatsApp Review",
    ratingValue: 0,
    icon: "message-square",
    quote:
      "I liked the service—you have comfortable new vehicles, the pricing is fair, and the team does very professional work.",
    photoLabel: "BS Consulting",
    clientName: "BS Consulting",
    clientRole: "Verified Client · Translated from French",
  },
  {
    id: "review-uzair",
    ratingLabel: "Verified WhatsApp Review",
    ratingValue: 0,
    icon: "message-square",
    quote: "It was a wonderful experience, Alhamdulillah.",
    photoLabel: "Uzair",
    clientName: "Uzair",
    clientRole: "Verified Client · WhatsApp Review",
  },
  {
    id: "review-hammad-ahmed",
    ratingLabel: "Verified WhatsApp Review",
    ratingValue: 0,
    icon: "message-square",
    quote: "Reached safely, Alhamdulillah. Everything was good.",
    photoLabel: "M Hammad Ahmed",
    clientName: "M Hammad Ahmed",
    clientRole: "Verified Client · WhatsApp Review",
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
        id: "logo-slot-2",
        label: "Client Logo Slot 02",
        sectorHint: "Construction & Contracting · Pending release",
      },
      {
        id: "logo-slot-3",
        label: "Client Logo Slot 03",
        sectorHint: "Commercial Trading Group · Pending release",
      },
      {
        id: "logo-slot-4",
        label: "Client Logo Slot 04",
        sectorHint: "Consulting & Professional Services · Pending release",
      },
    ],
  },
  caseStories: {
    eyebrow: "Case Story Framework",
    heading: "Structured project outlines (ready for verified client cases)",
    intro:
      "Each case study follows a factual three-part record—challenge, execution steps taken, and verified outcome—published only with confirmed client facts.",
    items: [
      {
        id: "case-slot-1",
        sectorLabel: "Foreign Subsidiary Structure · Template Slot",
        clientLabel: "International Technology & Consulting Parent (TODO: Client approval)",
        challenge:
          "Needed 100% foreign-owned Saudi LLC structure, verified ISIC activity codes, and coordinated parent-company document attestations before local tender timelines.",
        whatWeDid:
          "Conducted upfront activity alignment, pre-audited corporate attestations, managed MISA Services filing and Ministry of Commerce CR, and prepared ZATCA/Qiwa portal activation.",
        result:
          "TODO: Record exact verified outcome and client-confirmed completion timeline upon permission.",
      },
      {
        id: "case-slot-2",
        sectorLabel: "Operational Launch & Banking · Template Slot",
        clientLabel: "Pakistani Commercial & Services Group (TODO: Client approval)",
        challenge:
          "Required clarity linking Commercial Registration authority clauses to corporate bank KYC expectations and investor General Manager residency sequencing.",
        whatWeDid:
          "Structured bilingual Articles of Association wording upfront, compiled full UBO and corporate KYC documentation pack, and coordinated PRO residency milestones.",
        result:
          "TODO: Record verified operational activation status upon client approval.",
      },
      {
        id: "case-slot-3",
        sectorLabel: "Ongoing Governance & Payroll · Template Slot",
        clientLabel: "Regional Contracting & Engineering Firm (TODO: Client approval)",
        challenge:
          "Needed unified monthly coordination across Qiwa employment contracts, Mudad WPS payroll verification, GOSI reconciliation, and ZATCA VAT filings.",
        whatWeDid:
          "Implemented monthly payroll/compliance calendar, reconciled employee records with GOSI wages, and monitored annual MISA and CR standing renewals.",
        result:
          "TODO: Record verified compliance continuity notes upon client approval.",
      },
    ],
  },
  testimonials: {
    eyebrow: "Client Reviews",
    heading: "Verified client feedback",
    note: "Real client messages received via WhatsApp, shared with client contact numbers kept private.",
    items: verifiedClientReviews,
  },
};

const galleryData: GalleryPageData = {
  hero: {
    eyebrow: "Gallery",
    title: "Our advisory environment and Saudi business districts",
    summary:
      "A visual overview of our corporate advisory environments and the commercial districts where our clients operate across the Kingdom. Real office interior and team photographs can be added as they arrive.",
    ctaLabel: "Visit or contact our office",
    ctaHref: "/formation/contact",
    backgroundPhoto: industriesSaudiBoulevard,
  },
  categories: [
    "All",
    "Business Districts",
    "Advisory & Signing",
    "Office & Team Slots",
  ],
  items: [
    {
      id: "gal-1",
      title: "Riyadh Financial District Architecture",
      category: "Business Districts",
      caption:
        "Modern glass and limestone financial towers anchoring international headquarters and subsidiaries in Riyadh.",
      image: heroRiyadhDaylight,
      alt: "Sunlit Riyadh financial district towers in clear daytime sky",
      placeholderLabel: "Riyadh Towers",
    },
    {
      id: "gal-2",
      title: "Corporate Advisory Suite",
      category: "Advisory & Signing",
      caption:
        "Structured one-on-one consultations covering MISA licensing pathways, entity options, and document attestation requirements.",
      image: whoWeArePartnership,
      alt: "Corporate advisor and international business founder shaking hands inside a sunlit Saudi boardroom",
      placeholderLabel: "Advisory Consultation",
    },
    {
      id: "gal-3",
      title: "Incorporation Paperwork Review",
      category: "Advisory & Signing",
      caption:
        "Careful pre-filing document verification across shareholder resolutions, AoA clauses, and translated certificates.",
      image: faqDealSigning,
      alt: "Founder reviewing and signing corporate formation papers across a walnut desk with an advisor",
      placeholderLabel: "Document Verification",
    },
    {
      id: "gal-4",
      title: "Saudi Commercial Plaza",
      category: "Business Districts",
      caption:
        "Daylight commercial boulevards supporting enterprise, trading, and international service companies across the Kingdom.",
      image: heroSaudiBusinessPlaza,
      alt: "Palm-lined commercial plaza in Saudi Arabia with professionals outside modern limestone buildings",
      placeholderLabel: "Commercial Plaza",
    },
    {
      id: "gal-5",
      title: "Riyadh Executive Corridor",
      category: "Business Districts",
      caption:
        "Growing non-oil enterprise ecosystems expanding across contracting, logistics, consulting, and tech sectors.",
      image: industriesSaudiBoulevard,
      alt: "Walkable sunlit Saudi commercial boulevard surrounded by sandstone facades and palms",
      placeholderLabel: "Executive Corridor",
    },
    {
      id: "gal-6",
      title: "Madinah Advisory Office (Pending Real Office Photos)",
      category: "Office & Team Slots",
      caption:
        "Suite No. 4, Mezzanine Floor, 7637 King Abdullah Branch Rd, Al Fath, Madinah — real photography to be added by owner (`TODO`).",
      alt: "Placeholder slot for Paradise Promises Madinah office interior photograph",
      placeholderLabel: "Madinah Office Photo — Pending Client Upload",
    },
  ],
};

export function getFormationClientsData(): ClientsPageData {
  return clientsData;
}

export function getFormationGalleryData(): GalleryPageData {
  return galleryData;
}
