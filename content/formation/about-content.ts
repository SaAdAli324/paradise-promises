import { siteConfig } from "@/config/site";
import heroExecutiveHandshakeDaylight from "@/public/images/formation/hero-executive-handshake-daylight.jpg";
import whoWeArePartnership from "@/public/images/formation/who-we-are-partnership.jpg";
import anabiyaMemonPhoto from "@/public/images/Team/Anabiya memon - operational & advisory manager.jpeg";
import munazzaMehmoodPhoto from "@/public/images/Team/munazza mehmood- corporate business manager.jpeg";
import salmanIqbalMemonPhoto from "@/public/images/Team/Salman iqbal memon -ceo.jpeg";
import type { FormationAboutData } from "@/types/formation-pages";

const primaryOffice = siteConfig.offices[0];

const formationAboutData: FormationAboutData = {
  hero: {
    eyebrow: "About Paradise Formations",
    title: "Grounded corporate guidance for entering Saudi Arabia",
    summary:
      "Paradise Formations is the company formation and corporate compliance arm of Paradise Promises—supporting Pakistani and international founders across Saudi licensing, registration, and day-to-day governance.",
    ctaLabel: "Schedule a consultation",
    ctaHref: "/formation/contact",
    backgroundPhoto: heroExecutiveHandshakeDaylight,
  },
  story: {
    eyebrow: "Our Story",
    heading: "Built to bring structure and transparency to Saudi market entry",
    paragraphs: [
      "With 11 years of experience, Paradise Formations provides professional company formation, CR registration, business licensing, government registrations, and corporate solutions in Saudi Arabia. We make the business setup process simple, smooth, and hassle-free.",
      `Operating from our desk in Madinah (${primaryOffice?.address ?? "Saudi Arabia"}) under Commercial Registration (CR) No. ${siteConfig.commercialRegistrationNumber}, Paradise Formations gives Pakistani and international entrepreneurs a dependable local team they can reach directly.`,
      "Foreign founders frequently run into fragmented advice across document attestations, MISA activity selection, Ministry of Commerce filings, and banking expectations. Our team coordinates those stages inside one structured workflow.",
    ],
    photo: whoWeArePartnership,
    photoAlt:
      "Saudi corporate advisor and international business owner shaking hands across a boardroom table overlooking Riyadh towers",
    photoCaption: "Madinah · Paradise Formations Advisory Desk",
  },
  missionVision: {
    missionLabel: "Our Mission",
    missionText:
      "To prepare every application thoroughly before filing—explaining Saudi corporate, tax, and labor requirements in plain language so founders avoid preventable delays and rework.",
    visionLabel: "Our Vision",
    visionText:
      "To be a trusted long-term corporate partner in Saudi Arabia for Pakistani and international business owners from first MISA license through sustainable compliant operations.",
  },
  values: {
    eyebrow: "Our Values",
    heading: "Standards that guide every client file",
    items: [
      {
        title: "Transparency before engagement",
        description:
          "Written breakdowns distinguishing advisory fees, official government portal charges, and realistic prerequisites before any filing begins.",
        icon: "scale",
      },
      {
        title: "Document accuracy first",
        description:
          "Checking parent-company attestations, passport validity, and ISIC code eligibility ahead of submission to avoid portal rejections.",
        icon: "file-check",
      },
      {
        title: "Single point of coordination",
        description:
          "One dedicated advisor coordinating across MISA, Ministry of Commerce, ZATCA, Qiwa, and Chamber milestones.",
        icon: "user-check",
      },
      {
        title: "Continuity beyond incorporation",
        description:
          "Ongoing PRO, HR, payroll, and statutory renewal discipline long after the initial Commercial Registration certificate issues.",
        icon: "shield-check",
      },
    ],
  },
  team: {
    eyebrow: "Leadership & Advisory Desk",
    heading: "Meet our leadership team",
    intro:
      "Direct access to the leadership and advisory managers guiding your Saudi company formation, licensing, and corporate governance.",
    members: [
      {
        id: "salman-iqbal-memon",
        name: "Salman Iqbal Memon",
        role: "Chief Executive Officer (CEO)",
        bioSlot:
          "Leads Paradise Formations' strategic direction, cross-border corporate structuring, and executive investor advisory across Saudi Arabia and Pakistan.",
        photo: salmanIqbalMemonPhoto,
        photoPlaceholderLabel: "Salman Iqbal Memon — CEO",
      },
      {
        id: "anabiya-memon",
        name: "Anabiya Memon",
        role: "Operational & Advisory Manager",
        bioSlot:
          "Oversees client onboarding, MISA and Commercial Registration workflows, document verification, and end-to-end advisory coordination.",
        photo: anabiyaMemonPhoto,
        photoPlaceholderLabel: "Anabiya Memon — Operational & Advisory Manager",
      },
      {
        id: "munazza-mehmood",
        name: "Munazza Mehmood",
        role: "Corporate Business Manager",
        bioSlot:
          "Manages corporate client relations, business licensing tracks, government portal coordination, and post-setup corporate support.",
        photo: munazzaMehmoodPhoto,
        photoPlaceholderLabel: "Munazza Mehmood — Corporate Business Manager",
      },
    ],
  },
  keyNumbers: {
    eyebrow: "Facts & Track Record",
    heading: "Verified company figures",
    note: "Verified figures reflecting Paradise Formations' operating experience, client reach, and service coverage across Saudi Arabia.",
    items: [
      {
        value: "50K+",
        label: "Clients supported across Saudi company formation, licensing, and corporate solutions",
        sourceNote: "Paradise Formations client track record",
      },
      {
        value: "11 Years",
        label: "Experience in CR registration, business licensing, and government portals",
        sourceNote: "Paradise Formations operating history",
      },
      {
        value: "16 Services",
        label: "End-to-end modules from company setup and sector permits to payroll & governance",
        sourceNote: "Published Paradise Formations service directory",
      },
      {
        value: "10 Licenses",
        label: "MISA and sector regulatory pathways supported",
        sourceNote: "MISA, MIMR, MEWA, REGA & TGA routes",
      },
    ],
  },
  approvals: {
    eyebrow: "Approvals & Registrations",
    heading: "Registered with official Saudi and Pakistani authorities",
    intro: `Paradise Promises operates under Saudi Commercial Registration (CR) No. ${siteConfig.commercialRegistrationNumber} and maintains official registrations across Saudi Arabia and Pakistan:`,
    items: [
      {
        name: "Ministry of Investment (MISA)",
        role: "Registered with the Ministry of Investment, Kingdom of Saudi Arabia.",
        icon: "award",
      },
      {
        name: "TGA Saudi Arabia",
        role: "Registered with the Transport General Authority, Kingdom of Saudi Arabia.",
        icon: "truck",
      },
      {
        name: "Chamber of Commerce — Makkah",
        role: "Registered member of the Makkah Chamber of Commerce, Saudi Arabia.",
        icon: "stamp",
      },
      {
        name: "SECP",
        role: "Registered with the Securities and Exchange Commission of Pakistan.",
        icon: "landmark",
      },
      {
        name: "Chamber of Commerce — Lahore",
        role: "Registered member of the Lahore Chamber of Commerce, Pakistan.",
        icon: "building-2",
      },
    ],
  },
};

export function getFormationAboutData(): FormationAboutData {
  return formationAboutData;
}
