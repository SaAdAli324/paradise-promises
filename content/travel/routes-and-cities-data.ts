import archMadinahCourtyard from "@/public/images/travel/arch-madinah-courtyard.jpg";
import saudiDesertDusk from "@/public/images/travel/saudi-desert-dusk.jpg";
import ziyaratJeddahCorniche from "@/public/images/travel/ziyarat-jeddah-corniche.jpg";
import ziyaratMadinahQuba from "@/public/images/travel/ziyarat-madinah-quba.jpg";
import ziyaratTaifMountains from "@/public/images/travel/ziyarat-taif-mountains.jpg";
import type { FaqItem } from "@/types/common";
import type {
  TravelCityCoverage,
  TravelRouteGroup,
  TravelRoundTripComparisonRow,
  TravelRoundTripDetail,
} from "@/types/travel-pages";

export const travelRouteGroups: readonly TravelRouteGroup[] = [
  {
    id: "airport-corridors",
    eyebrow: "Airport Arrivals & Departures",
    heading: "Jeddah (JED) & Madinah (MED) Airport Routes",
    description:
      "Direct private meet-and-greet transfers between Saudi international terminals and your hotel.",
    items: [
      {
        id: "jed-makkah",
        code: "JED → MKH",
        title: "Jeddah Airport to Makkah Hotel",
        summary: "Direct terminal pickup after baggage claim straight to your Makkah hotel.",
        whatsappPrefill: "Assalam-o-Alaikum, please quote Jeddah Airport (JED) to Makkah hotel.",
      },
      {
        id: "jed-madinah",
        code: "JED → MED",
        title: "Jeddah Airport to Madinah Hotel",
        summary: "Private intercity highway transfer directly from Jeddah arrivals to Madinah.",
        whatsappPrefill: "Assalam-o-Alaikum, please quote Jeddah Airport (JED) to Madinah hotel.",
      },
      {
        id: "med-madinah",
        code: "MED → MED",
        title: "Madinah Airport to Madinah Hotel",
        summary: "Quick private reception from Prince Mohammad Airport to central Haram hotels.",
        whatsappPrefill: "Assalam-o-Alaikum, please quote Madinah Airport (MED) to Madinah hotel.",
      },
      {
        id: "med-makkah",
        code: "MED → MKH",
        title: "Madinah Airport to Makkah Hotel",
        summary: "Direct private transfer with optional Miqat stop coordination upon request.",
        whatsappPrefill: "Assalam-o-Alaikum, please quote Madinah Airport (MED) to Makkah hotel.",
      },
    ],
  },
  {
    id: "intercity-corridors",
    eyebrow: "Holy Cities & Regional Highways",
    heading: "Makkah, Madinah, Jeddah & Taif Inter-City Routes",
    description:
      "Door-to-door highway transfers timed around your check-out and prayer schedule.",
    items: [
      {
        id: "makkah-madinah",
        code: "MKH ↔ MED",
        title: "Makkah to Madinah (or Reverse)",
        summary: "Direct hotel-to-hotel transfer with optional planned stop at Badr.",
        whatsappPrefill: "Assalam-o-Alaikum, please quote Makkah to Madinah private transfer.",
      },
      {
        id: "makkah-jeddah",
        code: "MKH ↔ JED",
        title: "Makkah Hotel to Jeddah City / Airport",
        summary: "Punctual departure pickups for Jeddah hotels, Al-Balad, or JED Airport.",
        whatsappPrefill: "Assalam-o-Alaikum, please quote Makkah hotel to Jeddah.",
      },
      {
        id: "makkah-taif",
        code: "MKH ↔ TIF",
        title: "Makkah to Taif Private Return",
        summary: "Scenic mountain ascent via Al-Hada for families and day excursions.",
        whatsappPrefill: "Assalam-o-Alaikum, please quote Makkah to Taif private trip.",
      },
    ],
  },
  {
    id: "rail-and-ziyarat",
    eyebrow: "Haramain Rail & Local Pickups",
    heading: "Train Stations, Miqat & Ziyarat Corridors",
    description:
      "Timed station concourse pickups and private local Ziyarat circuits.",
    items: [
      {
        id: "hhr-makkah-madinah",
        code: "HHR → HTL",
        title: "Haramain Rail Station to Hotel",
        summary: "Coordinated pickups at Makkah, Madinah, and Jeddah Haramain Railway stations.",
        whatsappPrefill: "Assalam-o-Alaikum, please quote Haramain Rail Station to hotel transfer.",
      },
      {
        id: "ziyarat-circuits",
        code: "ZIYARAT",
        title: "Makkah, Madinah & Badr Ziyarat Circuits",
        summary: "Private return tours to sacred mosques, Uhud, Arafat, and Badr landmarks.",
        whatsappPrefill: "Assalam-o-Alaikum, please quote a private Ziyarat circuit.",
      },
    ],
  },
];

export const travelRoundTripPackages: readonly TravelRoundTripDetail[] = [
  {
    id: "track-a",
    code: "ROUND TRIP A",
    title: "Jeddah Arrival Umrah Circuit",
    routeLine: "JED Airport → Makkah → Madinah → JED / MED",
    summary:
      "Built for pilgrims landing in Jeddah first, performing Umrah in Makkah, continuing to Madinah, and departing from Jeddah or Madinah.",
    legs: [
      "Jeddah Airport (JED) meet-and-greet to Makkah hotel",
      "Optional Makkah Ziyarat tour",
      "Makkah hotel to Madinah hotel (optional Badr stop)",
      "Optional Madinah Ziyarat tour",
      "Final drop to Jeddah (JED) or Madinah (MED) Airport",
    ],
    recommendedFor: "Families and groups arriving at Jeddah Airport first",
    featured: true,
    whatsappPrefill:
      "Assalam-o-Alaikum, please quote Round Trip A (JED Airport → Makkah → Madinah).",
  },
  {
    id: "track-b",
    code: "ROUND TRIP B",
    title: "Madinah Arrival Umrah Circuit",
    routeLine: "MED Airport → Madinah → Makkah → JED Airport",
    summary:
      "Designed for itineraries landing in Madinah first, continuing to Makkah for Umrah, and departing via Jeddah Airport.",
    legs: [
      "Madinah Airport (MED) meet-and-greet to Madinah hotel",
      "Optional Madinah Ziyarat tour",
      "Madinah hotel to Makkah hotel (with Miqat coordination)",
      "Optional Makkah Ziyarat tour",
      "Makkah hotel to Jeddah Airport (JED) departure",
    ],
    recommendedFor: "Pilgrims landing at Madinah Airport (MED) first",
    whatsappPrefill:
      "Assalam-o-Alaikum, please quote Round Trip B (MED Airport → Madinah → Makkah → JED).",
  },
  {
    id: "track-c",
    code: "ROUND TRIP C",
    title: "Extended Dual-Makkah Circuit",
    routeLine: "JED → Makkah → Madinah → Makkah → JED",
    summary:
      "Five-leg complete coverage for travellers arriving and departing from Jeddah who return to Makkah after Madinah.",
    legs: [
      "Jeddah Airport (JED) to Makkah hotel",
      "Makkah hotel to Madinah hotel",
      "Optional Madinah & Makkah Ziyarat excursions",
      "Madinah hotel back to Makkah hotel",
      "Makkah hotel to Jeddah Airport (JED) departure",
    ],
    recommendedFor: "Longer stays returning to Makkah before flying home",
    whatsappPrefill:
      "Assalam-o-Alaikum, please quote Round Trip C (Extended Dual-Makkah Circuit).",
  },
  {
    id: "custom-circuit",
    code: "CUSTOM PLAN",
    title: "Haramain Rail + Ziyarat Custom Circuit",
    routeLine: "Flexible Airports · Haramain Stations · Taif / Badr",
    summary:
      "Combine Haramain High Speed Railway station transfers with private SUVs, Taif day trips, and Umrah guide support.",
    legs: [
      "Tailored airport & Haramain Rail station pickups",
      "Custom Makkah, Madinah, Taif, Badr, or Jeddah excursions",
      "Flexible vehicle upgrades per leg on request",
    ],
    recommendedFor: "Rail travellers, custom family itineraries, and VIP guests",
    whatsappPrefill:
      "Assalam-o-Alaikum, please quote a custom Saudi transport itinerary.",
  },
];

export const travelRoundTripComparison: readonly TravelRoundTripComparisonRow[] = [
  {
    feature: "Arrival Airport",
    trackA: "Jeddah (JED)",
    trackB: "Madinah (MED)",
    trackC: "Jeddah (JED)",
    custom: "JED / MED / Train",
  },
  {
    feature: "Inter-City Direction",
    trackA: "Makkah → Madinah",
    trackB: "Madinah → Makkah",
    trackC: "Makkah ↔ Madinah",
    custom: "Flexible multi-leg",
  },
  {
    feature: "Optional Ziyarat Tours",
    trackA: "Makkah & Madinah",
    trackB: "Madinah & Makkah",
    trackC: "Makkah, Madinah, Badr",
    custom: "+ Taif & Jeddah",
  },
  {
    feature: "Departure Airport",
    trackA: "JED or MED",
    trackB: "Jeddah (JED)",
    trackC: "Jeddah (JED)",
    custom: "Any hub",
  },
];

export const travelRoundTripFaqs: readonly FaqItem[] = [
  {
    id: "rt-faq-1",
    question: "Can we adjust Ziyarat days after booking a Round Trip package?",
    answer:
      "Yes. Share your preferred Ziyarat morning or afternoon timing with our WhatsApp dispatch desk ahead of the day so your driver is scheduled cleanly.",
  },
  {
    id: "rt-faq-2",
    question: "Is one vehicle class locked for all legs?",
    answer:
      "Most families keep one vehicle class across the full trip, though custom legs (such as adding a Hiace for luggage or VIP SUV for arrivals) can be quoted on request.",
  },
];

export const travelCitiesCoverage: readonly TravelCityCoverage[] = [
  {
    id: "makkah",
    city: "Makkah al-Mukarramah",
    eyebrow: "Haram Hotels · Miqat · Ziyarat",
    summary:
      "Dedicated pickups and drops across Makkah hotel zones, Aziziyah, Haramain Rail Station, Masjid Aisha (Tan'im), and Makkah Ziyarat landmarks.",
    image: archMadinahCourtyard,
    imageAlt: "Sunlit Arabian hotel courtyard for Makkah private chauffeur pickups",
    pickupPoints: [
      "Clock Tower & Jabal Omar hotel access points",
      "Aziziyah & Makkah Haramain Rail Station",
      "Masjid Aisha (Tan'im) & Ji'ranah Miqat trips",
    ],
    popularLinks: [
      { label: "Makkah Ziyarat Places", href: "/travel/ziyarat/makkah" },
      { label: "Inter-City Transfers", href: "/travel/services/inter-city-transfers" },
    ],
    whatsappPrefill: "Assalam-o-Alaikum, I need private transport in Makkah.",
  },
  {
    id: "madinah",
    city: "Madinah al-Munawwarah",
    eyebrow: "MED Airport · Central Haram · Ziyarat",
    summary:
      "Based in Madinah with prompt pickups from Prince Mohammad Airport (MED), central Markaziyah hotels, Haramain Rail Station, Masjid Quba, and Uhud.",
    image: ziyaratMadinahQuba,
    imageAlt: "Sunlit Masjid Quba courtyard in Madinah framed by palms and arches",
    pickupPoints: [
      "Madinah International Airport (MED)",
      "Central Markaziyah hotels around Masjid an-Nabawi",
      "Madinah Haramain Rail Station",
    ],
    popularLinks: [
      { label: "Madinah Ziyarat Places", href: "/travel/ziyarat/madinah" },
      { label: "Badr Historical Ziyarat", href: "/travel/ziyarat/badr" },
    ],
    whatsappPrefill: "Assalam-o-Alaikum, I need private transport in Madinah.",
  },
  {
    id: "jeddah",
    city: "Jeddah",
    eyebrow: "JED Airport · Al-Balad · Corniche",
    summary:
      "Flight-tracked arrivals and departures at King Abdulaziz International Airport (JED), plus private rides to Jeddah Waterfront, Al-Balad, and Makkah.",
    image: ziyaratJeddahCorniche,
    imageAlt: "Jeddah Red Sea waterfront promenade and sunlit architectural skyline",
    pickupPoints: [
      "King Abdulaziz Airport (JED) Terminals 1 & North",
      "Jeddah Haramain Rail Station",
      "Red Sea Corniche & Al-Balad hotels",
    ],
    popularLinks: [
      { label: "Airport Pick & Drop", href: "/travel/services/airport-transfers" },
      { label: "Round Trip Packages", href: "/travel/round-trips" },
    ],
    whatsappPrefill: "Assalam-o-Alaikum, I need private transport in Jeddah.",
  },
  {
    id: "taif",
    city: "Taif",
    eyebrow: "Highland Day Trips · Miqat Qarn al-Manazil",
    summary:
      "Private return trips from Makkah up the Al-Hada mountain road to Taif's historic mosques, rose gardens, viewpoints, and Miqat Qarn al-Manazil.",
    image: ziyaratTaifMountains,
    imageAlt: "Scenic mountain terraces and winding highway in Taif, Saudi Arabia",
    pickupPoints: [
      "Makkah hotel pickup & return",
      "Al-Hada mountain corridor & Shubra Palace area",
      "Miqat Qarn al-Manazil (Al-Sayl al-Kabir)",
    ],
    popularLinks: [{ label: "Taif Ziyarat & Sightseeing", href: "/travel/ziyarat/taif" }],
    whatsappPrefill: "Assalam-o-Alaikum, I would like a private Makkah to Taif trip quote.",
  },
  {
    id: "badr",
    city: "Badr",
    eyebrow: "Historic Battlefield · En-Route Stopover",
    summary:
      "Visited either as a dedicated excursion from Madinah or as a serene en-route stop along the Makkah–Madinah highway.",
    image: saudiDesertDusk,
    imageAlt: "Golden desert valley along the historic Hejaz route toward Badr",
    pickupPoints: [
      "Dedicated Madinah–Badr return excursion",
      "En-route stopover on Makkah ↔ Madinah transfers",
      "Bir Roha & Shuhada Badr area",
    ],
    popularLinks: [{ label: "Badr Historical Ziyarat", href: "/travel/ziyarat/badr" }],
    whatsappPrefill: "Assalam-o-Alaikum, I would like to include Badr in my transfer or Ziyarat.",
  },
];
