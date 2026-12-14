import { verifiedClientReviews } from "@/content/formation/clients-gallery-content";
import faqDealSigning from "@/public/images/formation/faq-deal-signing.jpg";
import heroExecutiveHandshakeDaylight from "@/public/images/formation/hero-executive-handshake-daylight.jpg";
import heroRiyadhDaylight from "@/public/images/formation/hero-riyadh-daylight.jpg";
import heroRiyadhKafdWide from "@/public/images/formation/hero-riyadh-kafd-wide.jpg";
import heroRiyadhKingFahdRoad from "@/public/images/formation/hero-riyadh-king-fahd-road.jpg";
import heroSaudiBusinessPlaza from "@/public/images/formation/hero-saudi-business-plaza.jpg";
import industriesSaudiBoulevard from "@/public/images/formation/industries-saudi-boulevard.jpg";
import processBoardroomTwilight from "@/public/images/formation/process-boardroom-twilight.jpg";
import whoWeArePartnership from "@/public/images/formation/who-we-are-partnership.jpg";
import type { FormationHomeData } from "@/types/formation";

// Original copy for Paradise Promises. All 4 non-testimonial editorial photos are wired.
const formationHomeData: FormationHomeData = {
  hero: {
    label: "Company Formation · Saudi Arabia",
    heading: "Establish your Saudi company with clarity and full compliance",
    paragraph:
      "Paradise Promises advises Pakistani and international investors through MISA investment licensing, commercial registration, and ongoing corporate governance across the Kingdom.",
    whatsappCtaLabel: "Chat on WhatsApp",
    whatsappPrefillMessage:
      "Hello Paradise Promises, I would like to inquire about company formation in Saudi Arabia.",
    secondaryCtaLabel: "See our services",
    secondaryCtaHref: "/formation#services",
    trustBadges: [
      "100% foreign ownership guidance",
      "MISA, CR & PRO under one roof",
      "Pakistani & global founder desk",
    ],
    slides: [
      {
        image: heroRiyadhDaylight,
        alt: "Riyadh's King Abdullah Financial District towers under a bright clear blue daytime sky",
      },
      {
        image: heroRiyadhKingFahdRoad,
        alt: "Modern Riyadh office towers along King Fahd Road in bright daylight",
      },
      {
        image: heroSaudiBusinessPlaza,
        alt: "Sunlit Saudi commercial plaza with limestone buildings and date palms",
      },
      {
        image: heroExecutiveHandshakeDaylight,
        alt: "Saudi executive and international founder shaking hands in a bright Riyadh office",
      },
    ],
    photoPlaceholderLabel: "Hero Architectural Photo — 4:3",
    approvalsHeading: "Coordinated across key Saudi authorities",
    authorityPortals: [
      {
        name: "MISA",
        subtitle: "Ministry of Investment",
        icon: "landmark",
      },
      {
        name: "Ministry of Commerce",
        subtitle: "Commercial Registration",
        icon: "file-check",
      },
      {
        name: "Chamber of Commerce",
        subtitle: "Entity Attestation",
        icon: "stamp",
      },
      {
        name: "ZATCA",
        subtitle: "Zakat, Tax & Customs",
        icon: "receipt",
      },
      {
        name: "Qiwa & GOSI",
        subtitle: "Labor & Social Insurance",
        icon: "shield-check",
      },
    ],
  },
  aboutMission: {
    label: "Who We Are",
    regionLabel: "Kingdom of Saudi Arabia",
    photoCaption: "Madinah · Corporate Advisory Desk",
    heading: "Your guide through Saudi company setup",
    missionStatement:
      "With 11 years of experience, Paradise Formations provides professional company formation, CR registration, business licensing, government registrations, and corporate solutions in Saudi Arabia. We make the business setup process simple, smooth, and hassle-free—explaining each requirement in plain language and following every filing through to approval.",
    photo: whoWeArePartnership,
    photoAlt:
      "Saudi corporate advisor and international business founder shaking hands across a boardroom table overlooking Riyadh towers",
    photoPlaceholderLabel: "Advisory Suite Photo — 4:3",
    metrics: [
      {
        value: "11 Years",
        label: "Experience in Saudi company formation & business licensing",
      },
      {
        value: "50K+",
        label: "Clients served across CR registration & corporate solutions",
      },
    ],
    aboutLinkLabel: "About Paradise Promises",
    aboutLinkHref: "/formation/about",
  },
  introVision: {
    label: "Our Promise",
    heading: "Starting a business in Saudi Arabia should not feel confusing",
    paragraph:
      "Registering a foreign-owned company involves multiple ministries, attested documents, and activity codes. We structure the process into clear stages so you always know what has been filed, what is under review, and what comes next.",
    visionLabel: "Our Vision",
    visionStatement:
      "To be a dependable ground partner in Saudi Arabia for Pakistani and international business owners—making market entry transparent, compliant, and practical from initial license to day-to-day operations.",
    keyPoints: [
      {
        title: "Right structure from the start",
        description:
          "Practical advice on matching your business activity, ownership structure, and MISA license before you commit.",
        icon: "compass",
      },
      {
        title: "Documents verified before filing",
        description:
          "Every passport, parent-company record, and attestation is checked carefully to prevent avoidable portal rejections.",
        icon: "file-check",
      },
      {
        title: "One dedicated point of contact",
        description:
          "Work with a single coordinator who tracks your licensing, commercial registration, and government filings end to end.",
        icon: "user-check",
      },
      {
        title: "Clear timelines and costs",
        description:
          "You receive a written breakdown of government fees, advisory scope, and realistic milestones before we begin.",
        icon: "scale",
      },
    ],
  },
  services: {
    label: "Services",
    heading: "Everything your company needs from day one",
    intro:
      "From securing your MISA investment license to managing visas, payroll, and tax filings, we cover every stage of operating in the Kingdom.",
    cardCtaLabel: "Explore",
    viewAllLabel: "View all services",
    viewAllHref: "/formation/services",
    items: [
      {
        title: "Company formation",
        description:
          "Entity structuring, trade name reservation, Commercial Registration (CR), and Chamber of Commerce setup for LLCs and foreign branches.",
        href: "/formation/services/company-formation",
        icon: "building-2",
        featured: true,
      },
      {
        title: "Licensing",
        description:
          "MISA investment licenses across services, trading, industrial, entrepreneurial, professional, real estate, and transport activities.",
        href: "/formation/services/licensing",
        icon: "award",
      },
      {
        title: "PRO and visas",
        description:
          "Investor and employee visas, Iqama issuance, Qiwa, Muqeem, and ongoing Saudi government portal transactions.",
        href: "/formation/services/pro-and-visas",
        icon: "id-card",
      },
      {
        title: "HR and payroll services",
        description:
          "GOSI registration, employment contracts, WPS payroll administration, Saudization tracking, and staff onboarding.",
        href: "/formation/services/hr-services",
        icon: "users",
      },
      {
        title: "Accounting and compliance",
        description:
          "Bookkeeping, ZATCA VAT and zakat filings, corporate tax compliance, and annual financial reporting support.",
        href: "/formation/services/accounting-and-compliance",
        icon: "calculator",
      },
      {
        title: "Corporate services",
        description:
          "Corporate bank account assistance, license renewals, share transfers, MoA amendments, and orderly company closures.",
        href: "/formation/services/corporate-services",
        icon: "briefcase",
      },
    ],
  },
  process: {
    label: "How We Work",
    heading: "Five steps from initial plan to active registration",
    backgroundPhoto: processBoardroomTwilight,
    steps: [
      {
        number: "01",
        title: "Free consultation",
        description:
          "Share your business model, ownership structure, and goals so we can confirm eligibility and map out requirements.",
        icon: "message-square",
      },
      {
        number: "02",
        title: "Structure and activity",
        description:
          "We match your business activities to official ISIC codes and recommend the right entity type and MISA license.",
        icon: "compass",
      },
      {
        number: "03",
        title: "Document preparation",
        description:
          "You receive a tailored document checklist, including guidance on parent-company attestations and Arabic translations.",
        icon: "folder-check",
      },
      {
        number: "04",
        title: "Filing and follow-up",
        description:
          "We submit applications across MISA, the Ministry of Commerce, and supporting portals, tracking every stage until approval.",
        icon: "send",
      },
      {
        number: "05",
        title: "Handover and next steps",
        description:
          "You receive your Commercial Registration, core portal access, and a practical plan for banking, visas, and compliance.",
        icon: "key-round",
      },
    ],
  },
  industries: {
    label: "Industries We Serve",
    heading: "Sectors we help launch in Saudi Arabia",
    intro:
      "We support founders and established companies entering high-demand Saudi sectors with full MISA and municipal licensing coordination.",
    industries: [
      { name: "Trading & Import/Export", icon: "package" },
      { name: "IT, Software & E-Commerce", icon: "cpu" },
      { name: "Construction & Contracting", icon: "hard-hat" },
      { name: "Consulting & Professional Services", icon: "briefcase" },
      { name: "Logistics & Transportation", icon: "truck" },
      { name: "Healthcare & Medical Services", icon: "stethoscope" },
      { name: "Hospitality, Restaurants & F&B", icon: "utensils" },
      { name: "Manufacturing & Industrial", icon: "factory" },
      { name: "Real Estate & Property Development", icon: "building" },
      { name: "Education, Media & Marketing", icon: "graduation-cap" },
    ],
    countriesHeading: "Support for foreign parent companies from",
    countries: [
      "Pakistan",
      "United Arab Emirates",
      "United Kingdom",
      "United States",
      "Qatar",
      "Bahrain",
      "Kuwait",
      "Oman",
      "Jordan",
      "Egypt",
      "Europe & International",
    ],
    photo: industriesSaudiBoulevard,
    photoAlt:
      "Modern Saudi Arabian commercial boulevard with bronze-glass skyscrapers, limestone colonnades, date palms, and corporate professionals",
    photoPlaceholderLabel: "Saudi Industries Photo — 4:5",
    completionTimeLabel: "Setup schedule",
    completionTimeValue: "Stage-by-Stage",
    completionTimeNote:
      "Confirmed upfront during your consultation based on license category and parent-company attestation readiness.",
  },
  whyChooseUs: {
    label: "Why Choose Us",
    heading: "What you can expect from us",
    intro:
      "Founders choose an advisory partner for accuracy, accountability, and continuity long after the registration certificate is issued.",
    reasons: [
      {
        title: "Transparent scope and pricing",
        description:
          "You receive a clear breakdown of government fees and advisory charges upfront, with no surprise add-ons mid-process.",
        icon: "receipt",
      },
      {
        title: "Single point of accountability",
        description:
          "One dedicated coordinator manages your filings across ministries and keeps you updated at every milestone.",
        icon: "user-check",
      },
      {
        title: "Continuity after registration",
        description:
          "Company formation is only day one—we stay with you for corporate banking, visas, GOSI, ZATCA filings, and annual renewals.",
        icon: "shield-check",
      },
    ],
    ctaLabel: "Speak to an advisor",
    ctaHref: "/formation#consultation",
  },
  vision2030: {
    label: "Saudi Vision 2030",
    heading: "A decisive time to establish your business in Saudi Arabia",
    paragraph:
      "Saudi Arabia is expanding foreign ownership across commercial and service sectors, digitizing government business portals, and channeling long-term investment into non-oil growth. We help you enter the Kingdom with the right legal foundation.",
    backgroundPhoto: heroRiyadhKafdWide,
    primaryCtaLabel: "Book a consultation",
    primaryCtaHref: "/formation#consultation",
    secondaryCtaLabel: "Read our guides",
    secondaryCtaHref: "/formation/blog",
    pillars: [
      {
        title: "100% foreign ownership access",
        description:
          "Many service, trading, technology, and industrial activities now allow full foreign shareholding without a local sponsor.",
      },
      {
        title: "Digital government portals",
        description:
          "Unified platforms across MISA, the Ministry of Commerce, ZATCA, and Qiwa make ongoing corporate administration clearer to manage.",
      },
      {
        title: "Non-oil sector expansion",
        description:
          "Sustained national investment across infrastructure, logistics, technology, healthcare, and tourism creates real demand for international firms.",
      },
      {
        title: "Regional hub advantages",
        description:
          "Positioned between Asia, Europe, and Africa, the Kingdom provides direct access to the largest consumer and enterprise market in the GCC.",
      },
    ],
    statistics: [
      {
        value: "65%",
        label: "Private sector share of GDP target",
        sourceNote: "Source: Saudi Vision 2030 (vision2030.gov.sa)",
      },
      {
        value: "35%",
        label: "SME contribution to GDP target",
        sourceNote: "Source: Saudi Vision 2030 (vision2030.gov.sa)",
      },
      {
        value: "5.7%",
        label: "Foreign direct investment to GDP target",
        sourceNote: "Source: Saudi Vision 2030 (vision2030.gov.sa)",
      },
      {
        value: "50%",
        label: "Non-oil exports share of non-oil GDP target",
        sourceNote: "Source: Saudi Vision 2030 (vision2030.gov.sa)",
      },
    ],
  },
  testimonials: {
    label: "Client Reviews",
    heading: "Verified feedback from our clients",
    intro:
      "Real recommendations from clients who set up their Saudi businesses with Paradise Formations.",
    items: verifiedClientReviews,
  },
  faq: {
    label: "Frequently Asked Questions",
    heading: "Practical answers before you register",
    intro:
      "Clear answers to the questions international and Pakistani founders ask most often before starting a Saudi entity.",
    items: [
      {
        id: "faq-1",
        question: "Can a foreign investor own 100% of a Saudi company?",
        answer:
          "In most eligible sectors—including services, technology, contracting, industrial, and qualifying trading activities—yes. A limited list of restricted activities requires Saudi participation or special approvals, so we verify your exact activity during the initial consultation.",
      },
      {
        id: "faq-2",
        question:
          "What is the difference between a MISA investment license and a Commercial Registration (CR)?",
        answer:
          "The MISA investment license authorizes a foreign individual or parent company to own and invest in a Saudi business. The Commercial Registration (CR), issued by the Ministry of Commerce, is the company's legal registration to operate and trade. Foreign-owned companies require both.",
      },
      {
        id: "faq-3",
        question: "Where do I start?",
        answer:
          "Book a free consultation or message us on WhatsApp. We review your business activity, ownership structure, and home-country documents, then outline the exact steps, license category, and expected costs.",
      },
      {
        id: "faq-4",
        question: "Can I set up my company from outside Saudi Arabia?",
        answer:
          "Many early formation stages—including document review, MISA license filing, and initial registration steps—can be coordinated remotely with properly attested paperwork. Certain steps, such as final corporate bank account activation or resident visa biometrics, may require an in-person visit or an authorized local representative.",
      },
      {
        id: "faq-5",
        question: "How long does company formation take?",
        answer:
          "Timelines vary based on your license category, business activity approvals, and how quickly parent-company documents are attested in your home country. After reviewing your case, we give you a realistic stage-by-stage schedule before filing.",
      },
      {
        id: "faq-6",
        question: "Which documents do I need?",
        answer:
          "Requirements depend on whether you register through an existing foreign parent company or under an entrepreneurial route. Typically, you will need passport copies for shareholders and the general manager, plus attested corporate registration and financial records where a foreign parent company is involved.",
      },
      {
        id: "faq-7",
        question: "Which license is right for my business?",
        answer:
          "Your license depends on your core business activity, whether you sell services or physical goods, your ownership structure, and any sector-specific regulator involved (such as transport or real estate). We match your activity to the right MISA category during our first call.",
      },
      {
        id: "faq-8",
        question: "Where are your offices?",
        answer:
          "Our office is located at Suite No. 4, Mezzanine Floor, 7637 King Abdullah Branch Rd, Al Fath, Madinah 42312, Saudi Arabia.",
      },
    ],
    photo: faqDealSigning,
    photoAlt:
      "International executive signing company incorporation papers with a fountain pen across a walnut and travertine desk with a Saudi advisor",
    photoPlaceholderLabel: "Deal Confirmation Photo — 4:3",
    helpBoxHeading: "Still have questions?",
    helpBoxBody:
      "Speak directly with an advisor about your business activity, licensing route, and document checklist.",
    helpBoxCtaLabel: "Talk to us",
    helpBoxCtaHref: "/formation#consultation",
  },
  finalCta: {
    label: "Start Your Formation",
    heading: "Ready to register your company in Saudi Arabia?",
    summaryLine:
      "Tell us about your business activity and ownership goals, and we will map out the right license, legal structure, and next steps.",
    ctaLabel: "Book a free consultation",
    ctaHref: "/formation#consultation",
    whatsappCtaLabel: "Chat on WhatsApp",
    whatsappPrefillMessage:
      "Hello Paradise Promises, I would like to book a consultation for company formation in Saudi Arabia.",
    backgroundPhoto: heroRiyadhKafdWide,
  },
};

export function getFormationHomeData(): FormationHomeData {
  return formationHomeData;
}
