import archVipArrival from "@/public/images/travel/arch-vip-arrival.jpg";
import fleetFamilyVan from "@/public/images/travel/fleet-family-van.jpg";
import fleetLuxurySedan from "@/public/images/travel/fleet-luxury-sedan.jpg";
import heroPanoramicHejaz from "@/public/images/travel/hero-panoramic-hejaz.jpg";
import saudiHospitalityColonnade from "@/public/images/travel/saudi-hospitality-colonnade.jpg";
import ziyaratMadinahQuba from "@/public/images/travel/ziyarat-madinah-quba.jpg";
import type {
  TravelRelatedCardItem,
  TravelServiceDetail,
} from "@/types/travel-pages";

const travelServicesList: readonly TravelServiceDetail[] = [
  {
    slug: "airport-transfers",
    title: "Airport Pick & Drop Transfers",
    eyebrow: "Jeddah (JED) & Madinah (MED)",
    shortSummary:
      "Private flight-monitored meet-and-greet pickups and hotel drops at Jeddah King Abdulaziz and Madinah Prince Mohammad International Airports.",
    overviewHeading: "Calm Terminal Reception for Arriving Pilgrims & Families",
    overviewParagraphs: [
      "After a long international flight, navigating airport queues with family members and luggage can be exhausting. Our airport transfer service assigns a dedicated private vehicle and chauffeur to greet you after baggage claim and take you directly to your Makkah or Madinah hotel.",
      "Share your flight number when confirming your booking so our dispatch team tracks arrival updates and adjusts pickup timing if your flight lands early or faces a delay.",
    ],
    idealFor: [
      "Umrah pilgrims arriving at Jeddah (JED) heading to Makkah or Madinah",
      "Families arriving at Madinah (MED) with elderly parents or children",
      "Business travellers requiring punctual terminal-to-hotel transfers",
      "Departure drops timed comfortably ahead of international check-in",
    ],
    includedItems: [
      "100% private climate-controlled vehicle matched to your luggage load",
      "Flight arrival monitoring with coordinated driver dispatch",
      "Direct door-to-door drop-off at your Makkah, Madinah, or Jeddah hotel",
      "Optional Miqat stop coordination when requested in advance",
      "Written upfront quote agreed before your travel date",
    ],
    steps: [
      {
        number: "01",
        title: "Send Flight & Hotel Details",
        description:
          "Share your arrival airport, flight number, passenger count, suitcase count, and hotel name on WhatsApp or our booking form.",
      },
      {
        number: "02",
        title: "Confirm Vehicle & Quote",
        description:
          "Receive a clear written quote for a sedan, Staria van, GMC Yukon XL, or Hiace suited to your group.",
      },
      {
        number: "03",
        title: "Terminal Meet & Direct Ride",
        description:
          "Your chauffeur coordinates with you on arrival and drives you straight to your hotel entrance.",
      },
    ],
    faqs: [
      {
        id: "air-faq-1",
        question: "What if our flight to Jeddah or Madinah is delayed?",
        answer:
          "Share your flight number when booking. Our dispatch desk monitors live arrival updates so your driver adjusts pickup timing accordingly.",
      },
      {
        id: "air-faq-2",
        question: "Can we request a stop at Miqat on the way from Madinah Airport?",
        answer:
          "Yes, please mention any Miqat stop when requesting your quote so we schedule your transfer route properly.",
      },
      {
        id: "air-faq-3",
        question: "Are airport pickups ever shared with other travellers?",
        answer:
          "No. Every transfer is private for your family or group only.",
      },
    ],
    relatedSlugs: ["inter-city-transfers", "local-transfers", "pilgrim-services"],
    whatsappPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like a quote for Airport Pick & Drop (JED or MED).",
    icon: "plane",
    image: archVipArrival,
    imageAlt: "Private chauffeur welcoming arriving guests outside a sunlit Saudi airport terminal",
  },
  {
    slug: "inter-city-transfers",
    title: "Inter-City Private Transfers",
    eyebrow: "Makkah · Madinah · Jeddah · Taif",
    shortSummary:
      "Direct highway transfers between Makkah, Madinah, Jeddah, and Taif in late-model private sedans, family vans, VIP SUVs, and coaches.",
    overviewHeading: "Direct Highway Travel Between the Two Holy Cities",
    overviewParagraphs: [
      "Travelling between Makkah and Madinah with family luggage is most comfortable in a private vehicle timed around your hotel check-out and prayer schedule. Our chauffeurs drive directly from your Makkah hotel lobby to your Madinah hotel door.",
      "Travellers wishing to pause at Badr historical sites or rest stops along the highway can include that request when reserving their vehicle.",
    ],
    idealFor: [
      "Makkah to Madinah and Madinah to Makkah hotel-to-hotel transfers",
      "Jeddah city hotel to Makkah or Madinah private rides",
      "Families with multiple suitcases who prefer door-to-door luggage handling",
      "Groups wanting an optional Badr stop en route",
    ],
    includedItems: [
      "Hotel lobby pickup and direct drop-off at your destination hotel",
      "Flexible departure time aligned with your check-out or Salah",
      "Optional Badr stopover arranged in your written itinerary",
      "Full choice of sedan, Staria/Starex, GMC Yukon XL, or Hiace",
    ],
    steps: [
      {
        number: "01",
        title: "Choose Route & Departure Time",
        description:
          "Tell us your pickup hotel, destination city, preferred departure hour, and whether you want a Badr stop.",
      },
      {
        number: "02",
        title: "Select Vehicle Class",
        description:
          "Pick from executive sedans, spacious Staria vans, VIP SUVs, or group coaches.",
      },
      {
        number: "03",
        title: "Direct Highway Transfer",
        description:
          "Your driver meets you at the hotel lobby at the scheduled time for a smooth intercity drive.",
      },
    ],
    faqs: [
      {
        id: "ic-faq-1",
        question: "Can we stop at Badr while travelling between Makkah and Madinah?",
        answer:
          "Yes. Mention the Badr stop when requesting your quote so we include it in your itinerary.",
      },
      {
        id: "ic-faq-2",
        question: "Do you pick up directly from hotels near Masjid al-Haram and Masjid an-Nabawi?",
        answer:
          "Yes. Our drivers coordinate the closest permitted hotel access point for smooth luggage loading.",
      },
    ],
    relatedSlugs: ["airport-transfers", "local-transfers", "ziyarat-sightseeing-tours"],
    whatsappPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, I need a quote for an inter-city transfer between Makkah and Madinah.",
    icon: "route",
    image: heroPanoramicHejaz,
    imageAlt: "Scenic Saudi highway winding through sunlit Hejaz mountains",
  },
  {
    slug: "local-transfers",
    title: "Local & Haramain Train Station Transfers",
    eyebrow: "Haramain Rail · City Hotels · Malls",
    shortSummary:
      "Punctual private pickups and drops for Haramain High Speed Railway stations, city hotels, malls, and local errands in Makkah, Madinah, and Jeddah.",
    overviewHeading: "Coordinated Haramain Station & City-Wide Mobility",
    overviewParagraphs: [
      "Using the Haramain High Speed Railway between Jeddah, Makkah, and Madinah still requires reliable ground transport from the station concourse to your hotel. Our drivers meet you at the station arrival area at your train's arrival time.",
      "We also provide point-to-point local transfers within Makkah, Madinah, and Jeddah for family visits, Miqat trips (such as Masjid Aisha / Tan'im), and shopping districts.",
    ],
    idealFor: [
      "Haramain High Speed Railway station-to-hotel pickups and drops",
      "Short Miqat trips in Makkah for additional Umrah",
      "Jeddah Corniche, Al-Balad, and mall transfers",
      "Hourly or point-to-point family city rides",
    ],
    includedItems: [
      "Timed pickup matched to your Haramain Railway arrival or departure",
      "Assistance loading suitcases from station exit to hotel entrance",
      "Clean, air-conditioned private vehicle for your party only",
    ],
    steps: [
      {
        number: "01",
        title: "Share Train Time or Local Route",
        description:
          "Send your Haramain train schedule or city pickup/drop locations via WhatsApp.",
      },
      {
        number: "02",
        title: "Confirm Vehicle",
        description:
          "Receive a clear quote for a sedan, van, or SUV matching your group.",
      },
      {
        number: "03",
        title: "Timed Station or Hotel Pickup",
        description:
          "Meet your driver outside the station or hotel lobby with zero waiting.",
      },
    ],
    faqs: [
      {
        id: "loc-faq-1",
        question: "Which Haramain Rail stations do you cover?",
        answer:
          "We cover Jeddah Airport Station, Jeddah Al-Sulaymaniyah Station, Makkah Station, and Madinah Station.",
      },
      {
        id: "loc-faq-2",
        question: "Can we book a quick return ride to Masjid Aisha (Tan'im)?",
        answer:
          "Yes, local Miqat return rides from Makkah hotels are available on request.",
      },
    ],
    relatedSlugs: ["airport-transfers", "inter-city-transfers", "ziyarat-sightseeing-tours"],
    whatsappPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, I need a Haramain Rail Station or local city transfer quote.",
    icon: "car",
    image: fleetLuxurySedan,
    imageAlt: "Executive chauffeur saloons ready for Haramain Rail Station and city pickups",
  },
  {
    slug: "ziyarat-sightseeing-tours",
    title: "Ziyarat & Sightseeing Tours",
    eyebrow: "Makkah · Madinah · Taif · Badr · Jeddah",
    shortSummary:
      "Unhurried private Ziyarat tours to sacred landmarks in Makkah and Madinah, historic Badr, Taif mountains, and Jeddah Corniche.",
    overviewHeading: "Thoughtful Private Visits to Historic & Scenic Landmarks",
    overviewParagraphs: [
      "Ziyarat should never feel rushed. With a private vehicle reserved exclusively for your family or group, you can visit Masjid Quba, Mount Uhud, Masjid al-Qiblatain, Jabal al-Noor, Arafat, Mina, Muzdalifah, and historic Badr at your own pace.",
      "We also arrange full-day private escapes to Taif's cool mountain ridges and rose gardens, as well as Jeddah's Red Sea Waterfront and Al-Balad heritage district.",
    ],
    idealFor: [
      "Families wanting unhurried Makkah and Madinah Ziyarat circuits",
      "Elderly pilgrims who benefit from close vehicle drop-off near landmarks",
      "Day trips from Makkah to Taif or en-route stops at Badr",
      "Small groups and VIP guests seeking private sightseeing",
    ],
    includedItems: [
      "Private vehicle and driver dedicated for the entire tour duration",
      "Hotel pickup and return drop-off at your convenience",
      "Flexible pacing for prayers at Masjid Quba and landmark stops",
      "Option to pair with a dedicated male or female Umrah guide",
    ],
    steps: [
      {
        number: "01",
        title: "Select City & Landmarks",
        description:
          "Choose Makkah Ziyarat, Madinah Ziyarat, Taif, Badr, or Jeddah sightseeing.",
      },
      {
        number: "02",
        title: "Pick Morning or Afternoon Slot",
        description:
          "Confirm your preferred departure hour and vehicle size on WhatsApp.",
      },
      {
        number: "03",
        title: "Guided Private Excursion",
        description:
          "Travel comfortably between landmarks and return directly to your hotel.",
      },
    ],
    faqs: [
      {
        id: "ziy-faq-1",
        question: "Can we combine Makkah-to-Madinah transfer with a Badr Ziyarat stop?",
        answer:
          "Yes, Badr can be added as an en-route stop on your inter-city transfer or booked as a dedicated return trip from Madinah.",
      },
      {
        id: "ziy-faq-2",
        question: "Are female or male guides available for Ziyarat?",
        answer:
          "Yes, you can request a male or female Umrah guide in advance when booking your tour.",
      },
    ],
    relatedSlugs: ["pilgrim-services", "inter-city-transfers", "group-corporate-transport"],
    whatsappPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like to book a private Ziyarat or sightseeing tour.",
    icon: "compass",
    image: ziyaratMadinahQuba,
    imageAlt: "Sunlit Masjid Quba courtyard in Madinah framed by palms and limestone arches",
  },
  {
    slug: "pilgrim-services",
    title: "Other Pilgrim Services & Assistance",
    eyebrow: "Umrah Guides · Wheelchair Care · Child Seats",
    shortSummary:
      "Dedicated male and female Umrah guides, hotel-door wheelchair assistance, child seats, and thoughtful family support across Makkah and Madinah.",
    overviewHeading: "Personal Care for First-Time Pilgrims & Elders",
    overviewParagraphs: [
      "Travelling with elderly parents, young children, or performing Umrah for the first time calls for extra care beyond just a car and driver. Our pilgrim support desk arranges knowledgeable male and female Umrah guides as well as wheelchair assistance.",
      "Let us know your family's specific comfort requirements—including child seats or extra luggage capacity—when reserving your transport.",
    ],
    idealFor: [
      "First-time Umrah pilgrims seeking step-by-step guidance",
      "Senior citizens and guests requiring wheelchair support",
      "Families travelling with infants and toddlers needing child seats",
      "Women-led groups requesting a female Umrah guide",
    ],
    includedItems: [
      "Advance coordination of male or female Umrah guides",
      "Wheelchair assistance arranged with hotel pickup/drop support",
      "Child seats fitted on request when reserving your vehicle",
      "Direct WhatsApp coordination with our Saudi support desk",
    ],
    steps: [
      {
        number: "01",
        title: "Share Support Requirements",
        description:
          "Tell us if you need a male/female guide, wheelchair support, or child seats.",
      },
      {
        number: "02",
        title: "Schedule Confirmation",
        description:
          "We confirm availability and coordinate timing with your hotel and transfer.",
      },
      {
        number: "03",
        title: "Dedicated On-Ground Care",
        description:
          "Your guide or assistant meets you at the agreed time and location.",
      },
    ],
    faqs: [
      {
        id: "pil-faq-1",
        question: "How far in advance should we request a male or female Umrah guide?",
        answer:
          "Please request guide or wheelchair assistance when booking your transfers so we can confirm availability for your dates.",
      },
      {
        id: "pil-faq-2",
        question: "Can wheelchair support be paired with airport and hotel transfers?",
        answer:
          "Yes, we coordinate spacious vehicles such as Hyundai Staria or GMC Yukon XL alongside wheelchair assistance.",
      },
    ],
    relatedSlugs: ["airport-transfers", "ziyarat-sightseeing-tours", "inter-city-transfers"],
    whatsappPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like to arrange an Umrah guide, wheelchair assistance, or child seats.",
    icon: "wheelchair",
    image: saudiHospitalityColonnade,
    imageAlt: "Sunlit Arabian hospitality colonnade welcoming arriving families and elders",
  },
  {
    slug: "group-corporate-transport",
    title: "Group & B2B Agency Transport",
    eyebrow: "Hiace · Coaster · Luxury Buses",
    shortSummary:
      "Coordinated multi-vehicle fleets, Toyota Hiace vans, Toyota Coasters, and luxury group buses for Umrah groups, families, and partner travel agencies.",
    overviewHeading: "Reliable Ground Allocations for Groups & Travel Agencies",
    overviewParagraphs: [
      "Tour operators, corporate delegations, and large extended families require synchronized pickups across airports, hotels, and Ziyarat schedules. Our fleet scales from Toyota Hiace vans to Toyota Coasters and full-size luxury coaches.",
      "Travel agencies partnering with Paradise Promises Travels & Tours receive dedicated dispatch coordination and structured partner terms.",
    ],
    idealFor: [
      "Umrah tour operators and B2B travel agencies",
      "Large extended families travelling together in one vehicle",
      "Corporate delegations and institutional visits in KSA",
      "Multi-bus seasonal group movements",
    ],
    includedItems: [
      "Dedicated fleet allocation across Hiace, Coaster, and Luxury Bus classes",
      "Synchronized multi-leg arrival, inter-city, and Ziyarat scheduling",
      "Single point of contact at our Saudi dispatch desk",
      "Written partner confirmation and clear service terms",
    ],
    steps: [
      {
        number: "01",
        title: "Submit Group Manifest",
        description:
          "Share your passenger count, arrival dates, hotel list, and Ziyarat plan.",
      },
      {
        number: "02",
        title: "Receive Fleet & Partner Quote",
        description:
          "Our B2B desk proposes the optimal vehicle mix and written pricing.",
      },
      {
        number: "03",
        title: "Coordinated Group Execution",
        description:
          "Every airport arrival, inter-city leg, and Ziyarat tour runs on one shared schedule.",
      },
    ],
    faqs: [
      {
        id: "grp-faq-1",
        question: "Do you work with international travel agencies on a B2B basis?",
        answer:
          "Yes. Visit our For Travel Agents (B2B) page or message our dispatch desk to set up ongoing seasonal allocations.",
      },
      {
        id: "grp-faq-2",
        question: "Can we mix VIP SUVs for group leaders with Coasters for pilgrims?",
        answer:
          "Yes, multi-vehicle allocations combining VIP SUVs, Staria vans, and Coasters are coordinated under one schedule.",
      },
    ],
    relatedSlugs: ["inter-city-transfers", "airport-transfers", "ziyarat-sightseeing-tours"],
    whatsappPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like a group or B2B agency transport quote.",
    icon: "users",
    image: fleetFamilyVan,
    imageAlt: "Spacious Hyundai Staria and Toyota Hiace family vans prepared for group transit",
  },
];

export function getAllTravelServices(): readonly TravelServiceDetail[] {
  return travelServicesList;
}

export function getAllTravelServiceSlugs(): readonly string[] {
  return travelServicesList.map((item) => item.slug);
}

export function getTravelServiceBySlug(
  slug: string
): TravelServiceDetail | undefined {
  return travelServicesList.find((item) => item.slug === slug);
}

export function getRelatedTravelServices(
  slugs: readonly string[]
): readonly TravelRelatedCardItem[] {
  return slugs
    .map((slug) => getTravelServiceBySlug(slug))
    .filter((item): item is TravelServiceDetail => Boolean(item))
    .map((item) => ({
      title: item.title,
      eyebrow: item.eyebrow,
      summary: item.shortSummary,
      href: `/travel/services/${item.slug}`,
    }));
}
