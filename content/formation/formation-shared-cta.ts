import heroRiyadhKafdWide from "@/public/images/formation/hero-riyadh-kafd-wide.jpg";
import processBoardroomTwilight from "@/public/images/formation/process-boardroom-twilight.jpg";
import type { FormationHomeData } from "@/types/formation";

const innerFinalCtaData: FormationHomeData["finalCta"] = {
  label: "Start Your Formation",
  heading: "Ready to register your company in Saudi Arabia?",
  summaryLine:
    "Tell us about your business activity and ownership structure, and we will prepare a clear route and fee breakdown.",
  ctaLabel: "Book a consultation",
  ctaHref: "/formation/contact",
  whatsappCtaLabel: "Chat on WhatsApp",
  whatsappPrefillMessage:
    "Hello Paradise Promises, I would like to discuss Saudi company formation.",
  backgroundPhoto: heroRiyadhKafdWide,
};

const sharedProcessData: FormationHomeData["process"] = {
  label: "How We Work",
  heading: "Five steps from initial plan to active registration",
  backgroundPhoto: processBoardroomTwilight,
  steps: [
    {
      number: "01",
      title: "Free consultation",
      description:
        "Share your business model, ownership structure, and goals so we confirm eligibility and map requirements.",
      icon: "message-square",
    },
    {
      number: "02",
      title: "Structure and activity",
      description:
        "We match your activities to official ISIC codes and recommend the right entity type and MISA license.",
      icon: "compass",
    },
    {
      number: "03",
      title: "Document preparation",
      description:
        "You receive a tailored checklist with guidance on parent-company attestations and Arabic translations.",
      icon: "folder-check",
    },
    {
      number: "04",
      title: "Filing and follow-up",
      description:
        "We coordinate filings across MISA, the Ministry of Commerce, and supporting portals through approval.",
      icon: "send",
    },
    {
      number: "05",
      title: "Handover and next steps",
      description:
        "You receive your Commercial Registration, portal access, and a practical setup plan for banking and visas.",
      icon: "key-round",
    },
  ],
};

export function getFormationInnerFinalCta(): FormationHomeData["finalCta"] {
  return innerFinalCtaData;
}

export function getFormationProcessSteps(): FormationHomeData["process"] {
  return sharedProcessData;
}
