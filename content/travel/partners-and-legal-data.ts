import { siteConfig } from "@/config/site";
import { groupOfficeMedia } from "@/content/shared/group-team-data";
import archVipArrival from "@/public/images/travel/arch-vip-arrival.jpg";
import gmcYukonXlImg from "@/public/images/travel/fleet/gmc-yukon-xl.jpg";
import heroPanoramicHejaz from "@/public/images/travel/hero-panoramic-hejaz.jpg";
import type { TravelFaqGroup, TravelLegalDocument } from "@/types/travel-pages";

export const travelPartnersData = {
  eyebrow: "B2B Agency & Group Desk",
  title: "For Travel Agents & Umrah Group Organizers",
  summary:
    "Partner with Paradise Promises Travels & Tours for reliable Saudi ground transport allocations across sedans, Staria vans, VIP SUVs, Hiace vans, Coasters, and luxury coaches.",
  benefits: [
    {
      title: "Multi-Vehicle Fleet Allocation",
      description:
        "Combine VIP SUVs for group leaders with Hyundai Staria vans, Toyota Hiace, Coasters, and Luxury Buses under one synchronized schedule.",
    },
    {
      title: "Dedicated Dispatch Coordination",
      description:
        "Single WhatsApp and email desk for flight manifests, hotel changes, and Ziyarat scheduling across Jeddah, Makkah, and Madinah.",
    },
    {
      title: "Clear Written Partner Terms",
      description:
        "Transparent written quotes, structured cancellation rules, and accountable Saudi commercial registration (CR " +
        siteConfig.commercialRegistrationNumber +
        ").",
    },
  ],
  whatsappPrefill:
    "Assalam-o-Alaikum Paradise Promises Travels & Tours, we are a travel agency interested in B2B ground transport rates in Saudi Arabia.",
} as const;

export const travelFaqGroups: readonly TravelFaqGroup[] = [
  {
    id: "booking-pricing",
    eyebrow: "Reservations & Privacy",
    title: "Booking & Quotes",
    summary: "How written quotes, private vehicle reservations, and confirmations work.",
    icon: "calendar",
    image: archVipArrival,
    imageAlt: "Private chauffeur welcoming arriving guests outside a sunlit Saudi airport terminal",
    items: [
      {
        id: "faq-b-1",
        question: "How do I request a quote and confirm a transfer?",
        answer:
          "Message us on WhatsApp or submit our booking form with your route, travel dates, passenger count, and luggage estimate. We reply with a clear written quote and confirm your reservation.",
      },
      {
        id: "faq-b-2",
        question: "Are transfers private or shared with other guests?",
        answer:
          "Every transfer and Ziyarat tour is 100% private for your family or group.",
      },
    ],
  },
  {
    id: "airports-routes",
    eyebrow: "Terminals & Highways",
    title: "Airports, Haramain Rail & Inter-City Routes",
    summary: "Flight delay monitoring at JED & MED, Haramain rail pickups, and Badr or Miqat stopovers.",
    icon: "plane",
    image: heroPanoramicHejaz,
    imageAlt: "Scenic Saudi highway winding through sunlit Hejaz mountains",
    items: [
      {
        id: "faq-r-1",
        question: "What happens if my flight to Jeddah (JED) or Madinah (MED) is delayed?",
        answer:
          "Share your flight number when booking so our dispatch team tracks arrival updates and adjusts pickup timing.",
      },
      {
        id: "faq-r-2",
        question: "Can we add a stop at Badr or Miqat along the route?",
        answer:
          "Yes—please mention Badr or Miqat stopovers when requesting your quote so we schedule them into your itinerary.",
      },
    ],
  },
  {
    id: "fleet-care",
    eyebrow: "Vehicles & Pilgrim Desk",
    title: "Vehicles, Luggage & Pilgrim Assistance",
    summary: "Choosing across our 14-vehicle fleet and arranging Umrah guides, wheelchairs, or child seats.",
    icon: "car",
    image: gmcYukonXlImg,
    imageAlt: "Glossy black GMC Yukon XL VIP SUV parked on sunlit stone paving",
    items: [
      {
        id: "faq-f-1",
        question: "Which vehicles are available for families and groups?",
        answer:
          "We operate a 14-vehicle lineup spanning Toyota Camry, Hyundai Sonata, Ford Taurus, Hyundai Starex & Staria, GMC Yukon XL, Chevrolet Suburban, Mercedes S-Class, BMW 730i, Audi A6/A4, Toyota Hiace, Coaster, and Luxury Buses.",
      },
      {
        id: "faq-f-2",
        question: "Do you provide Umrah guides, wheelchair support, or child seats?",
        answer:
          "Yes, male and female Umrah guides, wheelchair assistance, and child seats can be arranged when requested in advance.",
      },
    ],
  },
];

export const travelPrivacyPolicyDoc: TravelLegalDocument = {
  eyebrow: "Legal · Privacy",
  title: "Privacy Policy — Travels & Tours",
  summary:
    "How Paradise Promises Travels & Tours collects, uses, and safeguards traveler contact and itinerary details.",
  image: groupOfficeMedia.madinahReception.image,
  imageAlt: groupOfficeMedia.madinahReception.alt,
  lastUpdated: "December 2026",
  whatsappPrefill:
    "Assalam-o-Alaikum, I have a question regarding the Travel Privacy Policy.",
  sections: [
    {
      id: "collection",
      heading: "1. Information We Collect",
      paragraphs: [
        "When you request a transport quote or submit our booking form, we collect your name, phone/WhatsApp number, email address, and itinerary details (dates, routes, flight numbers, hotel names, and passenger count).",
      ],
      bullets: [
        "Lead contact details (name, WhatsApp/phone, email address)",
        "Trip logistics (arrival airport, flight number, hotel names, passenger & luggage counts)",
        "Optional accessibility or pilgrim guide requests shared by you",
      ],
    },
    {
      id: "usage",
      heading: "2. How We Use Your Details",
      paragraphs: [
        "Your information is used strictly to prepare written quotes, assign vehicles and drivers, track flight arrivals, and coordinate requested pilgrim support services across Makkah, Madinah, Jeddah, Taif, and Badr.",
      ],
    },
    {
      id: "protection",
      heading: "3. Data Sharing & Safeguards",
      paragraphs: [
        "We share pickup details only with assigned dispatch coordinators and drivers executing your confirmed trip. We do not sell or rent customer contact records to third-party marketers.",
      ],
    },
    {
      id: "contact",
      heading: "4. Updates & Data Inquiries",
      paragraphs: [
        `For updates or deletion requests regarding your inquiry records, email ${siteConfig.contactEmail} during office hours (${siteConfig.officeHours}).`,
      ],
    },
  ],
};

export const travelRefundPolicyDoc: TravelLegalDocument = {
  eyebrow: "Legal · Refunds & Changes",
  title: "Refund & Cancellation Policy",
  summary:
    "Clear terms governing itinerary changes, flight rescheduling, and cancellations for private Saudi transfers.",
  image: archVipArrival,
  imageAlt: "Private chauffeur welcoming arriving guests outside a sunlit Saudi airport terminal",
  lastUpdated: "December 2026",
  whatsappPrefill:
    "Assalam-o-Alaikum, I would like to review or update a confirmed travel booking.",
  sections: [
    {
      id: "schedule-changes",
      heading: "1. Flight Delays & Schedule Adjustments",
      paragraphs: [
        "If your airline adjusts arrival timing and you share the updated flight number with our desk ahead of arrival, our dispatchers adjust your pickup schedule accordingly.",
      ],
    },
    {
      id: "route-modifications",
      heading: "2. Route, Vehicle & Stopover Changes",
      paragraphs: [
        "Upgrading your vehicle class or adding a Badr or Miqat stopover can be arranged before departure based on fleet availability, with any revised quote confirmed clearly in writing.",
      ],
    },
    {
      id: "cancellations",
      heading: "3. Cancellations & Refund Review",
      paragraphs: [
        "Please notify our WhatsApp desk or email as early as possible if your travel plans change. Confirmed advance payments, where applicable, are reviewed transparently against notice timing and any vehicles or guides already dispatched.",
      ],
    },
    {
      id: "desk-support",
      heading: "4. Contacting Our Booking Desk",
      paragraphs: [
        `Send your booking reference or passenger name to ${siteConfig.contactEmail} or our WhatsApp booking desk during office hours (${siteConfig.officeHours}) for prompt written confirmation.`,
      ],
    },
  ],
};

export const travelPartnerTermsDoc: TravelLegalDocument = {
  eyebrow: "Legal · B2B Partners",
  title: "Partner Terms & Conditions",
  summary:
    "Operating terms for travel agencies and group organizers booking ground transport allocations through our B2B desk.",
  image: groupOfficeMedia.madinahExecutive.image,
  imageAlt: groupOfficeMedia.madinahExecutive.alt,
  lastUpdated: "December 2026",
  whatsappPrefill:
    "Assalam-o-Alaikum, our agency has a question about B2B partner terms.",
  sections: [
    {
      id: "allocations",
      heading: "1. Manifest Accuracy & Confirmations",
      paragraphs: [
        "Partner agencies must submit accurate passenger counts, luggage estimates, flight numbers, and hotel names prior to dispatch so appropriate vehicle classes are assigned without terminal delays.",
      ],
      bullets: [
        "Exact arrival airport/terminal and airline flight code",
        "Final passenger count and special mobility or wheelchair needs",
        "Confirmed hotel names in Makkah, Madinah, or Jeddah",
      ],
    },
    {
      id: "settlement",
      heading: "2. Written Quotes & Settlement",
      paragraphs: [
        "Rates, route inclusions, and settlement schedules are confirmed in writing per booking or seasonal agreement by Paradise Promises Group (CR No. " +
          siteConfig.commercialRegistrationNumber +
          ").",
      ],
    },
    {
      id: "changes",
      heading: "3. Group Schedule Changes & Peak Seasons",
      paragraphs: [
        "During Ramadan and seasonal Umrah peaks, group manifest updates or additional coach allocations should be communicated to our Madinah B2B desk as early as possible to preserve vehicle availability.",
      ],
    },
    {
      id: "communication",
      heading: "4. Dedicated Agency Support",
      paragraphs: [
        `Agency coordinators may reach our B2B desk via ${siteConfig.contactEmail} or our official Travel WhatsApp lines during office hours (${siteConfig.officeHours}).`,
      ],
    },
  ],
};
