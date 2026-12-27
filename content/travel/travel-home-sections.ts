import { siteConfig } from "@/config/site";
import saudiHospitalityColonnade from "@/public/images/travel/saudi-hospitality-colonnade.jpg";
import type { TravelHomeData } from "@/types/travel";

export const travelHomeSections: Pick<
  TravelHomeData,
  "pilgrimDeskChapter" | "processChapter" | "reviewsChapter" | "finalCta"
> = {
  pilgrimDeskChapter: {
    chapterLabel: "Chapter IV",
    heading: "Pilgrim Care, Daily Utilities & B2B Desk",
    summary:
      "Beyond private highway transfers, our Madinah desk supports first-time pilgrims, elderly parents, and partner travel agencies.",
    careItems: [
      {
        id: "umrah-guides",
        title: "Male & Female Umrah Guides",
        description:
          "Knowledgeable male and female companions assisting first-time pilgrims, families, and elders during Umrah.",
        href: "/travel/services/pilgrim-services",
        icon: "users",
        whatsappPrefill:
          "Assalam-o-Alaikum, please share details for a male or female Umrah guide.",
      },
      {
        id: "wheelchair-care",
        title: "Wheelchair & Elder Care",
        description:
          "Hotel-door wheelchair assistance, child seats, and spacious vans tailored for elderly parents and families.",
        href: "/travel/services/pilgrim-services",
        icon: "wheelchair",
        whatsappPrefill:
          "Assalam-o-Alaikum, I would like to arrange wheelchair assistance and family transport.",
      },
      {
        id: "haramain-rail",
        title: "Haramain Rail Station Pickups",
        description:
          "Timed station-to-hotel pickups at Jeddah, Makkah, and Madinah Haramain High Speed Railway concourses.",
        href: "/travel/services/local-transfers",
        icon: "car",
        whatsappPrefill:
          "Assalam-o-Alaikum, I need a private transfer from Haramain Rail Station to my hotel.",
      },
    ],
    utilitiesHeading: "Pilgrim Guide & Daily Utilities",
    utilities: [
      { id: "duas", label: "Duas & Supplications", href: "/travel/guide/duas", icon: "bookOpen" },
      { id: "prayer", label: "Prayer Times", href: "/travel/guide/prayer-times", icon: "clock" },
      { id: "hijri", label: "Hijri Calendar", href: "/travel/guide/hijri-calendar", icon: "calendar" },
      { id: "qibla", label: "Qibla Direction", href: "/travel/guide/qibla-direction", icon: "compass" },
      { id: "currency", label: "SAR Converter", href: "/travel/guide/currency-converter", icon: "sparkles" },
      { id: "weather", label: "Makkah & Madinah Weather", href: "/travel/guide/weather", icon: "mapPin" },
    ],
    b2bEyebrow: "For Travel Agencies & Group Organizers",
    b2bHeading: "B2B Fleet & Umrah Group Contracting",
    b2bSummary:
      "Partner with our Saudi dispatch desk for dedicated multi-vehicle Umrah allocations, Hiace and Coaster group fleets, and priority seasonal rates.",
    b2bCtaLabel: "B2B Agency Desk",
    b2bCtaHref: "/travel/partners",
  },
  processChapter: {
    chapterLabel: "Chapter V",
    heading: "Flight-Tracked Dispatch & Registered Credentials",
    summary:
      "Four clear steps from your initial WhatsApp inquiry to your chauffeur greeting you at arrivals.",
    backgroundImage: saudiHospitalityColonnade,
    ctaLabel: "Start Booking on WhatsApp",
    ctaPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like to start a private transport booking.",
    steps: [
      {
        number: "01",
        icon: "calendar",
        title: "Share Dates, Route & Group Size",
        description:
          "Send your arrival city, hotel names, travel dates, passenger count, and suitcase estimate on WhatsApp or our form.",
      },
      {
        number: "02",
        icon: "car",
        title: "Receive Written Vehicle Quote",
        description:
          "Our coordinators recommend the right vehicle from our 14-vehicle fleet and send a clear all-inclusive written quote.",
      },
      {
        number: "03",
        icon: "shield",
        title: "Lock Schedule & Dispatch Pass",
        description:
          "Once confirmed, your booking schedule and support desk contact are issued ahead of your flight.",
      },
      {
        number: "04",
        icon: "plane",
        title: "Flight-Tracked Pickup & Ride",
        description:
          "We monitor your flight or train arrival and connect you with your driver at the terminal or hotel lobby.",
      },
    ],
    stats: [
      { id: "clients", value: "50K+", label: "Clients Served" },
      { id: "years", value: "11+", label: "Years Experience" },
      { id: "fleet", value: "14", label: "Modern Vehicles" },
    ],
    registrationsLabel: "Registered & Coordinated With",
    registrations: [
      "TGA Saudi Arabia",
      "SECP Pakistan",
      "Chamber of Commerce (Makkah & Lahore)",
      `CR No. ${siteConfig.commercialRegistrationNumber}`,
    ],
  },
  reviewsChapter: {
    chapterLabel: "Chapter VI",
    heading: "Verified Traveller Reviews",
    summary:
      "Real WhatsApp feedback from Pakistani and international travellers who rode with Paradise Promises Travels & Tours.",
    allReviewsLabel: "View full reviews archive",
    allReviewsHref: "/travel/reviews",
  },
  finalCta: {
    eyebrow: "Ready to Plan Your Journey",
    heading: "Reserve Your Private Chauffeur in Minutes",
    summary:
      "Message our Saudi travel desk on WhatsApp or request a tailored itinerary quote for your family, group, or agency.",
    primaryCtaLabel: "Book on WhatsApp",
    primaryCtaPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like to book private transport in Saudi Arabia.",
    secondaryCtaLabel: "Open Booking Form",
    secondaryCtaHref: "/travel/contact",
    officeHoursNote: `Travel Desk Hours: ${siteConfig.officeHours}`,
  },
};
