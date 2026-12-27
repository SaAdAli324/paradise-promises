import { siteConfig } from "@/config/site";
import { travelHomeSections } from "@/content/travel/travel-home-sections";
import archMadinahCourtyard from "@/public/images/travel/arch-madinah-courtyard.jpg";
import archVipArrival from "@/public/images/travel/arch-vip-arrival.jpg";
import fleetFamilyVan from "@/public/images/travel/fleet-family-van.jpg";
import fleetLuxurySedan from "@/public/images/travel/fleet-luxury-sedan.jpg";
import fleetSedanCoach from "@/public/images/travel/fleet-sedan-coach.jpg";
import fleetVipSuv from "@/public/images/travel/fleet-vip-suv.jpg";
import heroPanoramicHejaz from "@/public/images/travel/hero-panoramic-hejaz.jpg";
import saudiDesertDusk from "@/public/images/travel/saudi-desert-dusk.jpg";
import ziyaratJeddahCorniche from "@/public/images/travel/ziyarat-jeddah-corniche.jpg";
import ziyaratMadinahQuba from "@/public/images/travel/ziyarat-madinah-quba.jpg";
import ziyaratTaifMountains from "@/public/images/travel/ziyarat-taif-mountains.jpg";
import type { TravelHomeData } from "@/types/travel";

const travelHomeData: TravelHomeData = {
  hero: {
    pedigreeLabel: "Monograph No. 01 · Hejaz Private Chauffeur Standard",
    headlineLead: "The Art of",
    headlineAccent: "Sacred Arrival",
    headlineTail: "in Saudi Arabia",
    paragraph:
      "Private chauffeur transfers between Jeddah, Makkah, Madinah, Taif, and Badr. Airport meet-and-greet, Haramain Rail coordination, and curated Ziyarat across 14 modern vehicles.",
    primaryCtaLabel: "Book on WhatsApp",
    primaryCtaPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like to book private transport in Saudi Arabia. Please share availability and rates.",
    secondaryCtaLabel: "Configure Boarding Pass",
    secondaryCtaHref: "#boarding-pass",
    primaryArchImage: archMadinahCourtyard,
    primaryArchAlt:
      "Sunlit Madinah courtyard framed by warm Arabian limestone arches and palms",
    secondaryArchImage: archVipArrival,
    secondaryArchAlt:
      "Private executive chauffeur arrival at a sunlit Saudi international terminal",
    backdropImage: heroPanoramicHejaz,
    backdropAlt: "",
    proofItems: [
      "50K+ Clients Served",
      "11+ Years Experience",
      "14 Modern Vehicles",
      `CR ${siteConfig.commercialRegistrationNumber}`,
    ],
  },
  boardingPass: {
    headerTitle: "PARADISE PROMISES · PRIVATE CHAUFFEUR PASS",
    corridorCode: "JED ✈ MAK ➔ MED",
    stubEyebrow: "Dispatch Stub",
    stubTitle: "Flight-Tracked Meet & Greet",
    stubDescription:
      "Luggage care, Umrah guide & wheelchair assistance available on request.",
    ctaLabel: "Issue WhatsApp Quote",
    presets: [
      {
        id: "round-trip-a",
        label: "Round Trip A",
        itineraryDisplay: "JED Airport → Makkah → Madinah",
        defaultPickup: "Jeddah Airport (JED)",
        defaultDestination: "Makkah & Madinah Round Trip (A)",
      },
      {
        id: "round-trip-b",
        label: "Round Trip B",
        itineraryDisplay: "MED Airport → Madinah → Makkah",
        defaultPickup: "Madinah Airport (MED)",
        defaultDestination: "Madinah & Makkah Round Trip (B)",
      },
      {
        id: "track-c",
        label: "Track C",
        itineraryDisplay: "Haramain Rail + Private SUV",
        defaultPickup: "Haramain Rail Station",
        defaultDestination: "Extended Dual-Makkah Circuit (C)",
      },
    ],
    pickups: [
      "Jeddah Airport (JED)",
      "Madinah Airport (MED)",
      "Makkah Haram Hotel",
      "Madinah Central Hotel",
      "Haramain Rail Station",
    ],
    destinations: [
      "Makkah & Madinah Round Trip (A)",
      "Madinah & Makkah Round Trip (B)",
      "Extended Dual-Makkah Circuit (C)",
      "Makkah Hotel Direct",
      "Madinah Hotel Direct",
      "Ziyarat (Taif / Badr / Jeddah)",
    ],
    vehicles: [
      "GMC Yukon XL / Suburban",
      "Mercedes S-Class / BMW 730i",
      "Hyundai Staria / Starex",
      "Camry / Sonata / Taurus",
      "Hiace / Coaster / Luxury Bus",
    ],
  },
  fleetChapter: {
    chapterLabel: "Chapter I",
    heading: "The 14-Vehicle Private Fleet",
    summary:
      "Late-model, climate-controlled vehicles maintained for serene intercity highway travel across the Kingdom.",
    viewAllLabel: "Inspect full 14-vehicle fleet",
    viewAllHref: "/travel/fleet",
    items: [
      {
        id: "vip-suvs",
        category: "VIP Full-Size SUVs",
        title: "GMC Yukon XL & Suburban",
        capacityHint: "VIP full-size SUVs · spacious family luggage",
        featured: true,
        href: "/travel/fleet/gmc-yukon-xl",
        image: fleetVipSuv,
        alt: "Black executive GMC Yukon XL and Chevrolet Suburban fleet on sunlit stone paving",
        whatsappPrefill:
          "Assalam-o-Alaikum, please share a quote for a VIP SUV (GMC Yukon XL / Chevrolet Suburban).",
      },
      {
        id: "chauffeur-saloons",
        category: "Chauffeur Saloons",
        title: "S-Class · BMW 730i · Audi A4/A6",
        capacityHint: "Executive luxury saloons · quiet chauffeur cabin",
        href: "/travel/fleet/mercedes-benz-s-class",
        image: fleetLuxurySedan,
        alt: "Luxury Mercedes-Benz S-Class, BMW 730i, and Audi executive saloons in daylight",
        whatsappPrefill:
          "Assalam-o-Alaikum, please share availability and rates for a Luxury Chauffeur Saloon (Mercedes S-Class / BMW 730i / Audi).",
      },
      {
        id: "executive-vans",
        category: "Executive Vans",
        title: "Staria · Starex · Toyota Hiace",
        capacityHint: "Spacious family & group vans · ample suitcase space",
        href: "/travel/fleet/hyundai-staria",
        image: fleetFamilyVan,
        alt: "Spacious Hyundai Staria, Starex, and Toyota Hiace family vans for Umrah transit",
        whatsappPrefill:
          "Assalam-o-Alaikum, please share a quote for a Family Van (Hyundai Staria / Starex / Toyota Hiace).",
      },
      {
        id: "sedans-coaches",
        category: "Sedans & Group Coaches",
        title: "Camry · Sonata · Taurus · Coaster · Bus",
        capacityHint: "Executive sedans & group coaches · solo to full-group",
        href: "/travel/fleet/toyota-camry",
        image: fleetSedanCoach,
        alt: "Executive sedans and group coaches prepared for private Saudi transfers",
        whatsappPrefill:
          "Assalam-o-Alaikum, please share a quote for a Sedan or Group Coach (Camry / Sonata / Taurus / Coaster / Bus).",
      },
    ],
  },
  routesChapter: {
    chapterLabel: "Chapter II",
    heading: "The Sacred Routes",
    summary:
      "Every route is private, direct, and coordinated around your flight, Haramain train, or hotel check-in.",
    backgroundImage: saudiDesertDusk,
    primaryCtaLabel: "Request Quote on WhatsApp",
    primaryCtaPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like a quote for a Saudi transfer route.",
    allRoutesLabel: "Explore all routes",
    allRoutesHref: "/travel/routes",
    ledgerItems: [
      {
        id: "airport-pickups",
        code: "JED · MED",
        title: "Airport Meet-and-Greet Pickups",
        description:
          "Jeddah King Abdulaziz (JED) and Madinah Prince Mohammad (MED) terminal greetings directly to your hotel door.",
        ctaLabel: "Book on WhatsApp",
        whatsappPrefill:
          "Assalam-o-Alaikum, I need a quote for Jeddah or Madinah Airport meet-and-greet pickup.",
        href: "/travel/services/airport-transfers",
      },
      {
        id: "intercity-rail",
        code: "MKH ↔ MED · HHR",
        title: "Makkah ↔ Madinah & Haramain Rail Transfers",
        description:
          "Direct intercity highway transfers (with optional Badr stop) or direct station-to-hotel pickups.",
        ctaLabel: "Book on WhatsApp",
        whatsappPrefill:
          "Assalam-o-Alaikum, I need a quote for Makkah to Madinah or Haramain Rail Station transfer.",
        href: "/travel/services/inter-city-transfers",
      },
      {
        id: "round-trips",
        code: "PACKAGES A · B · C",
        title: "Complete Umrah Round Trips",
        description:
          "Full multi-leg coverage from arrival through Makkah, Madinah, Ziyarat, and departure under one schedule.",
        ctaLabel: "Request Quote on WhatsApp",
        whatsappPrefill:
          "Assalam-o-Alaikum, please quote a complete Umrah Round Trip package (A, B, or C).",
        href: "/travel/round-trips",
      },
      {
        id: "ziyarat-excursions",
        code: "TAIF · BADR · JEDDAH",
        title: "Private Ziyarat & Regional Excursions",
        description:
          "Unhurried private return trips to sacred Makkah and Madinah sites, Taif mountains, Badr, and Jeddah.",
        ctaLabel: "Request Quote on WhatsApp",
        whatsappPrefill:
          "Assalam-o-Alaikum, I would like a quote for a private Ziyarat or regional day tour.",
        href: "/travel/ziyarat",
      },
    ],
    roundTripsHeading: "Umrah Round-Trip Circuits",
    roundTripsIntro:
      "Bundle your entire Saudi ground transport under one coordinated schedule—choose the circuit matching your arrival airport.",
    roundTrips: [
      {
        id: "track-a",
        code: "ROUND TRIP A",
        title: "Jeddah Arrival Circuit",
        routeLine: "JED Airport → Makkah → Madinah → JED / MED",
        description:
          "Ideal for pilgrims landing in Jeddah first, with Makkah & Madinah hotel transfers and optional Ziyarat.",
        featured: true,
        href: "/travel/round-trips",
        whatsappPrefill:
          "Assalam-o-Alaikum, please quote Round Trip A (JED Airport → Makkah → Madinah).",
      },
      {
        id: "track-b",
        code: "ROUND TRIP B",
        title: "Madinah Arrival Circuit",
        routeLine: "MED Airport → Madinah → Makkah → JED Airport",
        description:
          "Designed for flights arriving at Madinah first, continuing smoothly to Makkah and Jeddah departure.",
        href: "/travel/round-trips",
        whatsappPrefill:
          "Assalam-o-Alaikum, please quote Round Trip B (MED Airport → Madinah → Makkah → JED).",
      },
      {
        id: "track-c",
        code: "ROUND TRIP C",
        title: "Extended Dual-Makkah Circuit",
        routeLine: "JED → Makkah → Madinah → Makkah → JED",
        description:
          "Complete five-leg coverage for itineraries returning to Makkah before final airport departure.",
        href: "/travel/round-trips",
        whatsappPrefill:
          "Assalam-o-Alaikum, please quote Round Trip C (Extended Dual-Makkah Circuit).",
      },
    ],
  },
  ziyaratChapter: {
    chapterLabel: "Chapter III",
    heading: "Curated Ziyarat & Regional Journeys",
    summary:
      "Explore historic sanctuaries and scenic mountain corridors across Madinah, Taif, and Jeddah with dedicated private chauffeurs.",
    primaryCtaLabel: "Request Ziyarat Quote",
    primaryCtaPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like to inquire about Ziyarat tours or pilgrim assistance.",
    viewAllLabel: "Explore all Ziyarat tours",
    viewAllHref: "/travel/ziyarat",
    destinations: [
      {
        id: "madinah-quba",
        tag: "MADINAH SANCTUARY",
        title: "Madinah Sacred Sites",
        subtitle: "Masjid Quba, Uhud, Qiblatain & Seven Mosques",
        image: ziyaratMadinahQuba,
        alt: "Sunlit Masjid Quba courtyard in Madinah framed by palms and limestone arches",
        href: "/travel/ziyarat/madinah",
        whatsappPrefill:
          "Assalam-o-Alaikum, I would like to book a private Madinah Ziyarat tour.",
      },
      {
        id: "taif-mountains",
        tag: "HIGHLAND RETREAT",
        title: "Taif Mountain Escapes",
        subtitle: "Al-Hada ridge, Miqat Qarn al-Manazil & rose gardens",
        image: ziyaratTaifMountains,
        alt: "Scenic mountain terraces and winding valley road in Taif, Saudi Arabia",
        href: "/travel/ziyarat/taif",
        whatsappPrefill:
          "Assalam-o-Alaikum, I would like a private day trip quote from Makkah to Taif.",
      },
      {
        id: "jeddah-corniche",
        tag: "RED SEA CORRIDOR",
        title: "Jeddah Historic & Corniche",
        subtitle: "Al-Balad heritage quarter & Red Sea Waterfront",
        image: ziyaratJeddahCorniche,
        alt: "Jeddah Red Sea waterfront promenade and sunlit architectural skyline",
        href: "/travel/ziyarat",
        whatsappPrefill:
          "Assalam-o-Alaikum, I would like a private Jeddah city and Al-Balad tour quote.",
      },
    ],
  },
  pilgrimDeskChapter: travelHomeSections.pilgrimDeskChapter,
  processChapter: travelHomeSections.processChapter,
  reviewsChapter: travelHomeSections.reviewsChapter,
  faqChapter: {
    chapterLabel: "Chapter VII",
    heading: "Questions Before You Book",
    summary:
      "Clear answers on private vehicle sizing, flight tracking, Badr stops, and confirming your itinerary.",
    items: [
      {
        id: "trv-faq-1",
        question: "Are all transfers private or shared with other passengers?",
        answer:
          "Every transfer and Ziyarat tour booked with Paradise Promises Travels & Tours is 100% private for your family or group—you never wait for other passengers.",
      },
      {
        id: "trv-faq-2",
        question: "What happens if my flight to Jeddah or Madinah is delayed?",
        answer:
          "Share your flight number when booking. Our dispatch desk monitors live arrival updates so your driver adjusts pickup timing accordingly.",
      },
      {
        id: "trv-faq-3",
        question: "How do I choose the right vehicle size for my family and luggage?",
        answer:
          "Tell us the number of adults, children, and large suitcases when requesting a quote. We will recommend the best fit—from a Camry sedan to a Hyundai Staria, GMC Yukon XL, or Toyota Hiace.",
      },
      {
        id: "trv-faq-4",
        question: "Can we add a Badr stop on our Makkah to Madinah transfer?",
        answer:
          "Yes. You can book a direct Makkah–Madinah transfer or request a planned stop at Badr and Bir Roha along the route—just mention it when requesting your quote.",
      },
      {
        id: "trv-faq-5",
        question: "Do you arrange Umrah guides, wheelchair assistance, or child seats?",
        answer:
          "Yes. Upon advance request we coordinate male or female Umrah guides, hotel-pickup wheelchair assistance, child seats, and journey refreshments.",
      },
      {
        id: "trv-faq-6",
        question: "How do I get exact rates and confirm a booking?",
        answer:
          "Message our Travel WhatsApp desk (+966 57 279 7428) or submit our booking form with your route, date, and group size to receive a clear written quote and reservation confirmation.",
      },
    ],
  },
  finalCta: travelHomeSections.finalCta,
};

export function getTravelHomeData(): TravelHomeData {
  return travelHomeData;
}
