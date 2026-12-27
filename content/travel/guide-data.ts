import archMadinahCourtyard from "@/public/images/travel/arch-madinah-courtyard.jpg";
import saudiHospitalityColonnade from "@/public/images/travel/saudi-hospitality-colonnade.jpg";
import ziyaratJeddahCorniche from "@/public/images/travel/ziyarat-jeddah-corniche.jpg";
import ziyaratMadinahQuba from "@/public/images/travel/ziyarat-madinah-quba.jpg";
import ziyaratTaifMountains from "@/public/images/travel/ziyarat-taif-mountains.jpg";
import type { TravelGuideDetail } from "@/types/travel-pages";

const travelGuideList: readonly TravelGuideDetail[] = [
  {
    slug: "duas",
    title: "Umrah & Travel Duas",
    eyebrow: "Pilgrim Guide · Supplications",
    shortSummary:
      "Essential supplications for leaving home, boarding your vehicle, Talbiyah upon entering Ihram, and entering the Haramain.",
    image: ziyaratMadinahQuba,
    imageAlt: "Sunlit Masjid Quba courtyard in Madinah framed by palms and limestone arches",
    widgetKind: "duas",
    guidanceHeading: "Preparing Your Heart & Journey",
    guidancePoints: [
      "Recite the travel supplication when departing from home and again upon boarding your airport or inter-city vehicle.",
      "Begin Talbiyah aloud (for men) and softly (for women) once entering Ihram at the Miqat.",
      "Ask your driver before departure if you need a planned Miqat stop on Madinah-to-Makkah transfers.",
    ],
    duas: [
      {
        title: "Supplication When Boarding a Vehicle",
        occasion: "Beginning any car, train, or flight journey",
        arabic: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ",
        transliteration:
          "Subhanalladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila Rabbina lamunqalibun.",
        translation:
          "Glory be to Him who has subjected this to us, and we could never have it (by our efforts), and verily, to our Lord we indeed are to return.",
      },
      {
        title: "Talbiyah for Umrah",
        occasion: "Upon entering Ihram at the Miqat",
        arabic: "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ لَا شَرِيكَ لَكَ",
        transliteration:
          "Labbayk Allahumma labbayk, labbayka la sharika laka labbayk. Innal-hamda wan-ni'mata laka wal-mulk, la sharika lak.",
        translation:
          "Here I am, O Allah, here I am. Here I am, You have no partner, here I am. Surely all praise, grace and dominion belong to You. You have no partner.",
      },
      {
        title: "Entering the Masjid",
        occasion: "Stepping into Masjid al-Haram or Masjid an-Nabawi (right foot first)",
        arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
        transliteration: "Allahumma-ftah li abwaba rahmatik.",
        translation: "O Allah, open for me the gates of Your mercy.",
      },
    ],
    faqs: [
      {
        id: "dua-faq-1",
        question: "Can we request a Miqat stop during a Madinah-to-Makkah ride?",
        answer:
          "Yes, mention the Miqat stop (Dhul-Hulayfah / Bir Ali) when reserving your transfer.",
      },
    ],
    whatsappPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like to book an Umrah transfer with a Miqat stop.",
  },
  {
    slug: "prayer-times",
    title: "Makkah & Madinah Time & Prayer Planning",
    eyebrow: "Pilgrim Guide · KSA Clock",
    shortSummary:
      "Check live Saudi Arabia Standard Time (AST, UTC+3) for Makkah and Madinah to plan airport pickups, inter-city departures, and Ziyarat.",
    image: archMadinahCourtyard,
    imageAlt: "Sunlit Madinah courtyard framed by warm Arabian limestone arches",
    widgetKind: "clock",
    guidanceHeading: "Scheduling Ground Transfers Around Salah",
    guidancePoints: [
      "Saudi Arabia remains on Arabia Standard Time (AST, UTC+3) year-round with no daylight saving changes.",
      "Allow extra road margin before Jumu'ah, Maghrib, and Ramadan Iftar around central Haram corridors.",
      "Check official Haramain announcements or local mosque timetables daily for exact Adhan and Iqamah minutes.",
    ],
    faqs: [
      {
        id: "pt-faq-1",
        question: "Do your drivers adjust pickup times around Jumu'ah or Maghrib?",
        answer:
          "Yes. Our dispatchers recommend ideal departure windows so your family avoids peak Haram road closures.",
      },
    ],
    whatsappPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, please help us schedule our pickup around prayer times.",
  },
  {
    slug: "hijri-calendar",
    title: "Islamic Hijri Calendar & Date Converter",
    eyebrow: "Pilgrim Guide · Umm al-Qura",
    shortSummary:
      "View today's Hijri date and convert any Gregorian travel date into the Islamic Umm al-Qura calendar for Umrah planning.",
    image: saudiHospitalityColonnade,
    imageAlt: "Sunlit Arabian hospitality colonnade welcoming arriving pilgrims",
    widgetKind: "hijri",
    guidanceHeading: "Planning Seasonal Umrah Travel",
    guidancePoints: [
      "Saudi official Hijri dates follow the Umm al-Qura calendar, while Ramadan and Dhul-Hijjah starts depend on official moon sighting.",
      "Peak travel demand occurs during Ramadan, Rajab/Sha'ban, and school holiday weeks—reserve family vans and VIP SUVs early.",
    ],
    faqs: [
      {
        id: "hijri-faq-1",
        question: "How early should we book transport for Ramadan or peak Umrah dates?",
        answer:
          "Message our WhatsApp desk as soon as your flight dates and hotels are confirmed to lock in your preferred vehicle.",
      },
    ],
    whatsappPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like to check vehicle availability for our upcoming Umrah dates.",
  },
  {
    slug: "qibla-direction",
    title: "Qibla Direction Compass",
    eyebrow: "Pilgrim Guide · Kaaba Bearing",
    shortSummary:
      "Compute the exact geodesic bearing from major departure cities and Saudi hubs toward the Holy Kaaba in Makkah.",
    image: ziyaratMadinahQuba,
    imageAlt: "Sunlit Masjid Quba courtyard oriented toward the Qibla",
    widgetKind: "qibla",
    guidanceHeading: "Finding Qibla While Travelling",
    guidancePoints: [
      "Bearings shown are true north compass angles computed geodesically toward the Kaaba (21.4225° N, 39.8262° E).",
      "Inside Madinah al-Munawwarah, Qibla faces directly south (approx. 177°).",
    ],
    faqs: [
      {
        id: "qibla-faq-1",
        question: "Does this bearing use true north?",
        answer:
          "Yes, all angles are measured clockwise from true geographic north.",
      },
    ],
    whatsappPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like to inquire about Umrah transport.",
  },
  {
    slug: "currency-converter",
    title: "Saudi Riyal (SAR) Trip Estimator",
    eyebrow: "Pilgrim Guide · SAR Budget Tool",
    shortSummary:
      "Estimate Saudi Riyal (SAR) expenses against PKR, USD, GBP, or EUR using your current exchange rate.",
    image: ziyaratJeddahCorniche,
    imageAlt: "Sunlit Jeddah waterfront and contemporary Saudi architecture",
    widgetKind: "currency",
    guidanceHeading: "Practical Currency Tips in Makkah & Madinah",
    guidancePoints: [
      "Saudi Riyal (SAR) is pegged to the US Dollar; enter your bank or money-changer's exact rate below for an accurate estimate.",
      "Keep small SAR notes handy for daily refreshments, Zamzam packaging, and local purchases.",
      "Our transport quotes are provided clearly in writing before travel.",
    ],
    faqs: [
      {
        id: "cur-faq-1",
        question: "Are the rates in this calculator live market feeds?",
        answer:
          "No—the calculator starts with editable reference rates so you can type the exact rate offered by your bank or exchange.",
      },
    ],
    whatsappPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, please share a written quote for our transfers.",
  },
  {
    slug: "weather",
    title: "Makkah, Madinah & Taif Weather Guide",
    eyebrow: "Pilgrim Guide · Seasonal Packing",
    shortSummary:
      "Seasonal climate overview across Makkah, Madinah, Jeddah, and Taif to help you pack comfortably for every season.",
    image: ziyaratTaifMountains,
    imageAlt: "Scenic mountain terraces and clear sunlit sky in Taif, Saudi Arabia",
    widgetKind: "weather",
    guidanceHeading: "Seasonal Overview Across Saudi Hubs",
    guidancePoints: [
      "Winter (November – February): Pleasant days in Makkah and Jeddah; crisp, cool evenings in Madinah and chilly mountain air in Taif.",
      "Spring & Autumn (March – April, October): Warm afternoons and comfortable evenings ideal for Ziyarat.",
      "Summer (May – September): High midday heat; schedule outdoor Ziyarat early after Fajr and rely on climate-controlled private transfers.",
    ],
    faqs: [
      {
        id: "wth-faq-1",
        question: "Do all vehicles have strong multi-zone air conditioning?",
        answer:
          "Yes, every sedan, family van, SUV, and coach in our 14-vehicle fleet is maintained for peak Saudi summer cooling.",
      },
    ],
    whatsappPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, please suggest the best morning slot for Ziyarat.",
  },
];

export function getAllTravelGuides(): readonly TravelGuideDetail[] {
  return travelGuideList;
}

export function getAllTravelGuideSlugs(): readonly string[] {
  return travelGuideList.map((item) => item.slug);
}

export function getTravelGuideBySlug(
  slug: string
): TravelGuideDetail | undefined {
  return travelGuideList.find((item) => item.slug === slug);
}
