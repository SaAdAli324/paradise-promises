import { siteConfig } from "@/config/site";
import { getAllFormationServices } from "@/content/formation/services-data";
import heroRiyadhKafdWide from "@/public/images/formation/hero-riyadh-kafd-wide.jpg";
import heroSaudiBusinessPlaza from "@/public/images/formation/hero-saudi-business-plaza.jpg";
import type { FaqItem } from "@/types/formation";
import type {
  FormationLegalDocument,
  FormationPageHeroData,
} from "@/types/formation-pages";

export const contactPageData = {
  hero: {
    eyebrow: "Contact Paradise Formations",
    title: "Speak with our Saudi company formation desk",
    summary:
      "Send us a summary of your planned business activity and ownership goals, or reach our Madinah office directly by phone, WhatsApp, or email.",
    whatsappLabel: "Message on WhatsApp",
    whatsappPrefill:
      "Hello Paradise Promises, I would like to book a consultation about company formation in Saudi Arabia.",
    backgroundPhoto: heroSaudiBusinessPlaza,
  } satisfies FormationPageHeroData,
  formHeading: "Send an inquiry",
  formIntro:
    "Share basic details below so an advisor can prepare relevant license, document, and timeline guidance before responding.",
  serviceOptions: [
    ...getAllFormationServices().map((service) => service.title),
    "License Advisory (MISA / Sector License)",
    "Setup Package Inquiry",
    "General Consultation",
  ],
  workingHoursLabel: "Working Hours",
  workingHoursValue: siteConfig.officeHours,
  faqs: [
    {
      id: "cnt-1",
      question: "Do I need prepared company documents before contacting you?",
      answer:
        "No. An initial inquiry or call only needs a summary of your planned activity, ownership model, and home jurisdiction.",
    },
    {
      id: "cnt-2",
      question: "How does Paradise Formations follow up after I submit this form?",
      answer:
        "Our team reviews your inquiry details and replies via your preferred phone, WhatsApp, or email channel with initial route clarity and scheduling options.",
    },
    {
      id: "cnt-3",
      question: "Can international or Pakistani founders meet remotely?",
      answer:
        "Yes—initial consultations, activity checks, and document audits are conducted remotely via phone, WhatsApp, or video call.",
    },
  ] satisfies readonly FaqItem[],
};

export const privacyPolicyData: FormationLegalDocument = {
  slug: "privacy-policy",
  eyebrow: "Legal & Compliance",
  title: "Privacy Policy",
  summary:
    "How Paradise Promises collects, uses, safeguards, and handles inquiry information submitted through the Paradise Formations website.",
  noticeBanner:
    "Draft structure notice: Final legal wording, data controller registration identifiers, and retention periods should be reviewed and confirmed by legal counsel before production launch (`TODO: Client & legal counsel sign-off`).",
  sections: [
    {
      heading: "1. What data we collect",
      paragraphs: [
        "When you submit an inquiry form or initiate contact with Paradise Formations, we collect only the details you voluntarily provide—typically your name, phone/WhatsApp number, email address, selected service interest, message details, and the page URL from which your inquiry was submitted.",
        "We also store minimal browser-side display preferences (such as selected preview typography or theme option in local storage where applicable).",
      ],
    },
    {
      heading: "2. Why we collect and use your information",
      paragraphs: [
        "Inquiry details are used exclusively to respond to your consultation request, evaluate applicable Saudi corporate or licensing pathways, and follow up regarding your requested advisory scope.",
      ],
      bullets: [
        "Responding to inquiries via phone, WhatsApp, or email.",
        "Preparing tailored checklists and written service fee proposals.",
        "Preventing automated spam and abuse through rate-limiting and technical validation.",
      ],
    },
    {
      heading: "3. How inquiry data is stored and protected",
      paragraphs: [
        "Submitted contact details are forwarded internally to our advisory team inbox and internal inquiry log webhook strictly for follow-up handling.",
        "Reasonable administrative and technical security measures are maintained, and we do not sell or trade personal contact details to third-party marketers.",
      ],
    },
    {
      heading: "4. Your rights",
      paragraphs: [
        "Subject to applicable Saudi Arabian data protection regulations (including the Saudi Personal Data Protection Law — PDPL where applicable), you may request access to, correction of, or deletion of personal inquiry details submitted through this site.",
      ],
    },
    {
      heading: "5. Contact regarding privacy requests",
      paragraphs: [
        "To update or delete your inquiry details, please contact Paradise Promises directly via info@paradisepromisesgroup.com or reach our Madinah office listed on our Contact page.",
      ],
    },
  ],
};

export const termsOfUseData: FormationLegalDocument = {
  slug: "terms-of-use",
  eyebrow: "Legal & Compliance",
  title: "Terms of Use",
  summary:
    "Conditions governing access to informational guides, structural outlines, and corporate inquiry tools on Paradise Formations.",
  noticeBanner:
    "Draft structure notice: Have legal counsel confirm governing law clauses, Saudi commercial registration disclosures, and entity liability language prior to launch (`TODO: Legal counsel sign-off`).",
  sections: [
    {
      heading: "1. Acceptance and website use",
      paragraphs: [
        "By accessing the Paradise Promises / Paradise Formations website, you agree to use its pages solely for lawful informational review and genuine corporate service inquiries.",
        "Automated scraping, unauthorized submission abuse, or interference with server endpoints is prohibited.",
      ],
    },
    {
      heading: "2. Informational nature & legal disclaimers",
      paragraphs: [
        "Descriptions of Saudi MISA licenses, Ministry of Commerce rules, tax portals, labor regulations, and typical setup stages are provided for general orientation only.",
        "Saudi regulations, fee tariffs, and ministerial prerequisites change periodically and apply differently per applicant profile. Nothing on this site constitutes formal legal advice or establishes an advisory engagement until confirmed in a written service agreement.",
      ],
    },
    {
      heading: "3. Third-party portals and approvals",
      paragraphs: [
        "Final licensing, visa, municipal, and commercial banking approvals rest strictly with the relevant Saudi government authorities and licensed financial institutions.",
      ],
    },
    {
      heading: "4. Intellectual property",
      paragraphs: [
        "All original text, design layouts, visual branding, and Paradise Promises marks displayed on this website belong to Paradise Promises unless otherwise attributed.",
      ],
    },
    {
      heading: "5. Contact for questions",
      paragraphs: [
        "Questions regarding these Terms of Use may be sent to info@paradisepromisesgroup.com or directed to our Madinah office listed on the Contact page.",
      ],
    },
  ],
};

export const thankYouPageData = {
  eyebrow: "Inquiry Received",
  title: "Thank you for contacting Paradise Formations",
  message:
    "Your inquiry has been submitted. Our advisory team reviews incoming requests and responds through your preferred phone, email, or WhatsApp contact.",
  nextSteps: [
    "We check your inquiry against the relevant Saudi MISA license or post-setup service category.",
    "An advisor follows up to schedule an initial call or confirm what documents will help evaluate your case.",
    "If your matter is time-sensitive, you can message us directly on WhatsApp below.",
  ],
  whatsappLabel: "Message on WhatsApp now",
  whatsappPrefill:
    "Hello Paradise Promises, I just submitted an inquiry on the website and would like to connect with an advisor.",
  backgroundPhoto: heroRiyadhKafdWide,
};
