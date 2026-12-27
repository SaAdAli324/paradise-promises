import archMadinahCourtyard from "@/public/images/travel/arch-madinah-courtyard.jpg";
import saudiDesertDusk from "@/public/images/travel/saudi-desert-dusk.jpg";
import ziyaratJeddahCorniche from "@/public/images/travel/ziyarat-jeddah-corniche.jpg";
import ziyaratMadinahQuba from "@/public/images/travel/ziyarat-madinah-quba.jpg";
import ziyaratTaifMountains from "@/public/images/travel/ziyarat-taif-mountains.jpg";
import type {
  TravelRelatedCardItem,
  TravelZiyaratDetail,
} from "@/types/travel-pages";

const travelZiyaratList: readonly TravelZiyaratDetail[] = [
  {
    slug: "makkah",
    title: "Makkah Ziyarat Places",
    eyebrow: "Sacred Makkah Circuit",
    shortSummary:
      "Private door-to-door Ziyarat tour across Makkah's historic valleys, mountains, and Hajj landmarks at your family's pace.",
    overview:
      "Explore Makkah's foundational landmarks in a climate-controlled private vehicle without rushing between stops. Your chauffeur picks your family up directly from your hotel lobby and coordinates stops comfortably around prayer times.",
    image: ziyaratJeddahCorniche,
    imageAlt: "Sunlit Saudi architectural skyline and Makkah corridor",
    landmarks: [
      {
        name: "Jabal al-Noor (Ghar Hira)",
        note: "Mountain overlook of the Cave of Hira where the first revelation began.",
      },
      {
        name: "Jabal Thawr",
        note: "Historic mountain south of Makkah associated with the Hijrah journey.",
      },
      {
        name: "Mina, Arafat & Muzdalifah",
        note: "Drive through the sacred Hajj plains, Jabal al-Rahmah, and Masjid Namirah.",
      },
      {
        name: "Jannat al-Mu'alla & Masjid al-Jinn",
        note: "Historic cemetery and nearby mosques within old Makkah.",
      },
    ],
    planningNotes: [
      "Morning departures avoid midday heat and allow relaxed stops at Jabal al-Rahmah.",
      "Wheelchair support and male or female Umrah guides can be added upon advance request.",
      "Optional stop at Masjid Aisha (Tan'im) Miqat can be included at the end of the tour.",
    ],
    faqs: [
      {
        id: "mak-z-1",
        question: "Can elders remain comfortably inside the AC car at mountain viewpoints?",
        answer:
          "Yes. Your private vehicle stays parked near each viewpoint so elderly family members can view landmarks comfortably or step out at their own pace.",
      },
      {
        id: "mak-z-2",
        question: "Can we include Masjid Aisha (Tan'im) at the end?",
        answer:
          "Yes, just mention it when booking your Makkah Ziyarat tour.",
      },
    ],
    relatedSlugs: ["madinah", "places-in-makkah", "taif"],
    whatsappPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like to book a private Makkah Ziyarat tour.",
  },
  {
    slug: "madinah",
    title: "Madinah Ziyarat Places",
    eyebrow: "Masjid Quba · Uhud · Qiblatain",
    shortSummary:
      "Serene private Madinah Ziyarat covering Masjid Quba, Mount Uhud, Masjid al-Qiblatain, and the Seven Mosques.",
    overview:
      "From our Madinah base, our drivers guide families smoothly to the revered mosques and valleys of Madinah al-Munawwarah, allowing time for two rak'ahs of prayer at Masjid Quba and peaceful reflection at Uhud.",
    image: ziyaratMadinahQuba,
    imageAlt: "Sunlit Masjid Quba courtyard in Madinah framed by palms and limestone arches",
    landmarks: [
      {
        name: "Masjid Quba",
        note: "The first mosque founded in Islam; planned stop for ablution and voluntary prayer.",
      },
      {
        name: "Mount Uhud & Shuhada Uhud",
        note: "Historic plain and resting place of the martyrs of Uhud including Sayyiduna Hamza (RA).",
      },
      {
        name: "Masjid al-Qiblatain",
        note: "The Mosque of the Two Qiblahs overlooking Wadi al-Aqiq.",
      },
      {
        name: "Sab'a Masajid (Seven Mosques) & Salman al-Farsi Orchard",
        note: "Historic site of the Trench (Khandaq) and nearby date groves.",
      },
    ],
    planningNotes: [
      "Morning tours after Fajr or sunrise offer cooler temperatures and quieter courtyards.",
      "Direct pickup and drop-off at all central Markaziyah hotels near Masjid an-Nabawi.",
    ],
    faqs: [
      {
        id: "med-z-1",
        question: "Do you allow time to pray at Masjid Quba?",
        answer:
          "Yes, your driver waits comfortably while your family performs prayer inside Masjid Quba.",
      },
      {
        id: "med-z-2",
        question: "Can we combine Madinah Ziyarat with a trip to Badr?",
        answer:
          "Yes, Badr can be booked as an extended Madinah excursion or en-route to Makkah.",
      },
    ],
    relatedSlugs: ["badr", "makkah", "taif"],
    whatsappPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like to book a private Madinah Ziyarat tour.",
  },
  {
    slug: "taif",
    title: "Taif Sightseeing & Ziyarat",
    eyebrow: "Highland Excursion · Al-Hada · Miqat",
    shortSummary:
      "Private mountain return trips from Makkah to Taif's cool highlands, historic mosques, rose distilleries, and Miqat Qarn al-Manazil.",
    overview:
      "Ascend the scenic Al-Hada mountain highway from Makkah into Taif's refreshing highland climate. Families enjoy historic sites, mountain vistas, local fruit markets, and optional Miqat return stops.",
    image: ziyaratTaifMountains,
    imageAlt: "Scenic mountain terraces and winding highway in Taif, Saudi Arabia",
    landmarks: [
      {
        name: "Al-Hada Mountain Road & Cable Car Area",
        note: "Dramatic terraced valley views above the Makkah plains.",
      },
      {
        name: "Masjid Abdullah ibn Abbas & Old Taif",
        note: "Historic mosque and surrounding heritage quarter in central Taif.",
      },
      {
        name: "Taif Rose Farms & Al-Shafa Ridge",
        note: "Seasonal rose-water workshops and cool pine-lined viewpoints.",
      },
      {
        name: "Miqat Qarn al-Manazil (Al-Sayl al-Kabir)",
        note: "Optional stop on return for pilgrims intending to enter Ihram.",
      },
    ],
    planningNotes: [
      "Full-day private vehicle allows unhurried mountain stops and family lunch breaks.",
      "Available in sedans, Hyundai Staria vans, GMC Yukon XL, and Hiace for groups.",
    ],
    faqs: [
      {
        id: "taif-z-1",
        question: "Can we stop at Miqat Qarn al-Manazil on the way back to Makkah?",
        answer:
          "Yes, let our team know when booking so your driver routes your return through the Miqat.",
      },
    ],
    relatedSlugs: ["makkah", "madinah", "places-in-makkah"],
    whatsappPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, please share a quote for a private Makkah to Taif day trip.",
  },
  {
    slug: "badr",
    title: "Badr Historical Ziyarat",
    eyebrow: "Madinah Corridor · Bir Roha · Shuhada Badr",
    shortSummary:
      "Reflective private journeys to the valley of Badr and Bir Roha—either from Madinah or as a planned stopover on your Makkah–Madinah transfer.",
    overview:
      "Located along the historic route between Madinah and Makkah, Badr holds deep significance for pilgrims. Travel with a private driver who knows the valley landmarks and coordinates your stopover smoothly.",
    image: saudiDesertDusk,
    imageAlt: "Golden desert valley along the historic Hejaz route toward Badr",
    landmarks: [
      {
        name: "Shuhada Badr & Masjid al-Arish",
        note: "Historic valley overlooking Jabal al-Mala'ikah and the site of the Battle of Badr.",
      },
      {
        name: "Bir al-Roha (Well of Roha)",
        note: "Historic stopping point along the prophetic route between Makkah and Madinah.",
      },
    ],
    planningNotes: [
      "Bookable either as an en-route stopover on Makkah ↔ Madinah transfers or a dedicated Madinah return excursion.",
      "Bring comfortable walking shoes and sun protection.",
    ],
    faqs: [
      {
        id: "badr-z-1",
        question: "Is Badr included automatically on Makkah–Madinah transfers?",
        answer:
          "Direct Makkah–Madinah transfers take the expressway unless you request a Badr stopover when booking.",
      },
    ],
    relatedSlugs: ["madinah", "makkah", "taif"],
    whatsappPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like to book a Badr Ziyarat stopover or tour.",
  },
  {
    slug: "places-in-makkah",
    title: "Places to Visit in Makkah",
    eyebrow: "Heritage · Museums · Miqat & Family Spots",
    shortSummary:
      "Beyond the core Ziyarat circuit, discover museums, Miqat mosques, and family-friendly destinations in and around Makkah.",
    overview:
      "For families spending extra days in Makkah, we provide private point-to-point transport to cultural exhibitions, Miqat points for additional Umrah, and scenic routes toward Jeddah or Taif.",
    image: archMadinahCourtyard,
    imageAlt: "Sunlit Arabian limestone courtyard and private chauffeur arrival",
    landmarks: [
      {
        name: "Exhibition of the Two Holy Mosques Architecture",
        note: "Historic architectural artifacts and photographic archives of the Haramain.",
      },
      {
        name: "Hira Cultural District & Revelation Exhibition",
        note: "Modern educational visitor center at the foot of Jabal al-Noor.",
      },
      {
        name: "Masjid Aisha (Tan'im) & Masjid Ji'ranah",
        note: "Popular Miqat locations for residents and pilgrims performing additional Umrah.",
      },
    ],
    planningNotes: [
      "Combine cultural visits with morning Ziyarat or book a point-to-point family ride.",
    ],
    faqs: [
      {
        id: "pim-z-1",
        question: "Can our driver wait while we visit the Hira Cultural District?",
        answer:
          "Yes, mention wait-and-return timing when requesting your WhatsApp quote.",
      },
    ],
    relatedSlugs: ["makkah", "taif", "madinah"],
    whatsappPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like private transport for places to visit in Makkah.",
  },
];

export function getAllTravelZiyarat(): readonly TravelZiyaratDetail[] {
  return travelZiyaratList;
}

export function getAllTravelZiyaratSlugs(): readonly string[] {
  return travelZiyaratList.map((item) => item.slug);
}

export function getTravelZiyaratBySlug(
  slug: string
): TravelZiyaratDetail | undefined {
  return travelZiyaratList.find((item) => item.slug === slug);
}

export function getRelatedTravelZiyarat(
  slugs: readonly string[]
): readonly TravelRelatedCardItem[] {
  return slugs
    .map((slug) => getTravelZiyaratBySlug(slug))
    .filter((item): item is TravelZiyaratDetail => Boolean(item))
    .map((item) => ({
      title: item.title,
      eyebrow: item.eyebrow,
      summary: item.shortSummary,
      href: `/travel/ziyarat/${item.slug}`,
    }));
}
