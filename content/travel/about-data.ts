import { siteConfig } from "@/config/site";
import { groupOfficeMedia } from "@/content/shared/group-team-data";
import archMadinahCourtyard from "@/public/images/travel/arch-madinah-courtyard.jpg";
import archVipArrival from "@/public/images/travel/arch-vip-arrival.jpg";
import gmcYukonXlImg from "@/public/images/travel/fleet/gmc-yukon-xl.jpg";
import heroPanoramicHejaz from "@/public/images/travel/hero-panoramic-hejaz.jpg";
import salmanIqbalMemonPhoto from "@/public/images/Team/Salman iqbal memon -ceo.jpeg";
import type {
  TravelAboutSubpage,
  TravelRelatedCardItem,
} from "@/types/travel-pages";

const MADINAH_ADDR =
  siteConfig.offices[0]?.address ??
  "Suite No. 4, Mezzanine Floor, 7637 King Abdullah Branch Rd, Al Fath, Madinah 42312, Saudi Arabia";

const travelAboutSubpages: readonly TravelAboutSubpage[] = [
  {
    slug: "who-we-are",
    title: "Who We Are",
    eyebrow: "About Us · Paradise Promises Group",
    shortSummary:
      "A registered Saudi ground-transport division serving Pakistani and international pilgrims, families, and travel agencies with 11+ years of experience.",
    image: groupOfficeMedia.madinahReception.image,
    imageAlt: groupOfficeMedia.madinahReception.alt,
    showTeam: true,
    sections: [
      {
        heading: "Rooted in Madinah · Serving the Entire Hejaz",
        paragraphs: [
          `Paradise Promises Travels & Tours operates as the dedicated ground-transport and Umrah travel division of Paradise Promises Group (CR No. ${siteConfig.commercialRegistrationNumber}). With 11+ years of operating experience and 50,000+ clients supported across our group divisions, we coordinate calm, private highway transfers between Jeddah, Makkah, Madinah, Taif, and Badr.`,
          `From our Madinah headquarters (${MADINAH_ADDR}), our coordinators manage airport meet-and-greet arrivals, Haramain High Speed Railway station pickups, hotel-to-hotel inter-city journeys, and unhurried private Ziyarat circuits—always confirmed in writing before your flight departs.`,
        ],
      },
      {
        heading: "Built for Pakistani & International Pilgrims",
        paragraphs: [
          "Families arriving in Saudi Arabia for Umrah often travel with elderly parents, children, and multiple large suitcases. Unpredictable terminal taxis and shared buses create avoidable stress on what should be a deeply spiritual journey.",
          "Our 14-vehicle fleet—spanning Toyota Camry, Hyundai Sonata, Ford Taurus, Hyundai Staria, Starex, GMC Yukon XL, Chevrolet Suburban, Mercedes-Benz S-Class, BMW 730i, Audi A6/A4, Toyota Hiace, Coaster, and Luxury Group Buses—ensures every party gets the right cabin size and dedicated driver.",
        ],
      },
      {
        heading: "Registered Accountability Across Borders",
        paragraphs: [
          "Unlike informal ride brokers, Paradise Promises Group operates with formal registrations across TGA Saudi Arabia, Ministry of Investment Saudi Arabia (MISA), SECP Pakistan, and the Chambers of Commerce in Makkah and Lahore.",
          "That institutional backing gives both private Umrah families and partner travel agencies confidence that every written booking commitment is honored on the ground.",
        ],
      },
    ],
    pillarsHeading: "How Paradise Promises Operates",
    pillars: [
      {
        title: "Madinah Operations Base",
        description:
          "Physical presence in Madinah al-Munawwarah supporting real-time coordination across central Haram hotels, MED Airport, and Badr corridors.",
      },
      {
        title: "100% Private Reservations",
        description:
          "Every transfer and Ziyarat vehicle is reserved strictly for your family, corporate team, or agency group—never shared with strangers.",
      },
      {
        title: "Verified Registrations",
        description:
          `Licensed commercial entity (CR ${siteConfig.commercialRegistrationNumber}) registered with TGA Saudi Arabia, SECP, and Makkah & Lahore Chambers.`,
      },
    ],
    highlights: [
      "50,000+ clients served across group operations",
      "11+ years of Saudi & Pakistani client coordination",
      "14-vehicle modern private fleet across sedans, vans, SUVs, and coaches",
      `Physical headquarters in Madinah (${siteConfig.officeHours})`,
    ],
    faqs: [
      {
        id: "who-faq-1",
        question: "Is Paradise Promises Travels & Tours officially registered in Saudi Arabia?",
        answer: `Yes. We operate under Paradise Promises Group (CR No. ${siteConfig.commercialRegistrationNumber}) with TGA Saudi Arabia, SECP Pakistan, and Makkah & Lahore Chamber of Commerce registrations.`,
      },
      {
        id: "who-faq-2",
        question: "Do you serve both individual families and travel agencies?",
        answer:
          "Yes. We coordinate private family airport and Umrah transfers alongside multi-vehicle B2B allocations for partner travel agencies.",
      },
    ],
    relatedSlugs: ["why-choose-us", "ceos-message", "mission-vision"],
    whatsappPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like to learn more about your company and transport services.",
  },
  {
    slug: "why-choose-us",
    title: "Why Choose Us",
    eyebrow: "About Us · Our Advantage",
    shortSummary:
      "Private dedicated vehicles, flight-tracked airport reception, transparent written quotes, and attentive pilgrim care across Saudi Arabia.",
    image: gmcYukonXlImg,
    imageAlt: "Glossy black GMC Yukon XL VIP SUV parked on sunlit stone paving",
    sections: [
      {
        heading: "100% Private Vehicles Sized to Your Real Luggage",
        paragraphs: [
          "One of the most common arrival problems at Jeddah (JED) and Madinah (MED) airports is booking a car that cannot fit the family's suitcases and Zamzam cartons. Before confirming any reservation, our coordinators ask for your exact passenger and suitcase count and match you to the right model across our 14-vehicle fleet.",
          "Whether you need an agile Toyota Camry for a couple, a panoramic Hyundai Staria for elderly parents, an extended-wheelbase GMC Yukon XL, or a Toyota Coaster for an organized group, your vehicle is strictly private for your party alone.",
        ],
      },
      {
        heading: "Flight-Tracked Pickups & Haramain Rail Precision",
        paragraphs: [
          "International flights frequently arrive early or encounter terminal delays. By sharing your flight number or Haramain High Speed Railway schedule ahead of travel, our dispatch team monitors live updates and coordinates your driver's arrival outside the terminal or station concourse.",
          "Your family walks out to a waiting air-conditioned vehicle and rides directly to your hotel door without haggling or waiting in taxi queues.",
        ],
      },
      {
        heading: "Written Quotes & Complete Pilgrim Support",
        paragraphs: [
          "Every route, stopover (such as Badr or Miqat), and vehicle rate is agreed in writing on WhatsApp or email before travel—so there are zero surprise add-ons upon drop-off.",
          "Beyond driving, we coordinate male and female Umrah guides, hotel-door wheelchair assistance, and child seats when requested in advance.",
        ],
      },
    ],
    pillarsHeading: "Three Pillars Behind Every Ride",
    pillars: [
      {
        title: "Zero Shared Rides",
        description:
          "Your departure time follows your hotel check-out and prayer schedule—never another passenger's itinerary.",
      },
      {
        title: "Written Upfront Clarity",
        description:
          "Clear vehicle class, route stops, and pricing confirmed in writing before your journey begins.",
      },
      {
        title: "Elder & Family Readiness",
        description:
          "Low-step vans, wheelchair coordination, child seats, and patient chauffeurs accustomed to Haramain hotel access.",
      },
    ],
    highlights: [
      "Live arrival monitoring for Jeddah (JED), Madinah (MED), and Haramain Rail",
      "Written upfront pricing agreed before departure",
      "14 late-model vehicles from executive sedans to luxury buses",
      `Dedicated WhatsApp & phone desk (${siteConfig.officeHours})`,
    ],
    faqs: [
      {
        id: "why-faq-1",
        question: "What makes private transfers better than airport taxis?",
        answer:
          "Your vehicle class is guaranteed in advance for your luggage count, your flight arrival is monitored, pricing is fixed in writing beforehand, and our Madinah support desk stays reachable throughout your stay.",
      },
      {
        id: "why-faq-2",
        question: "Can we book multiple legs in one package?",
        answer:
          "Yes—choose Round Trip A, B, C, or a custom multi-leg itinerary covering arrivals, Makkah–Madinah transit, Ziyarat, and airport departure.",
      },
    ],
    relatedSlugs: ["who-we-are", "our-drivers", "customer-support"],
    whatsappPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like a quote for our upcoming Saudi trip.",
  },
  {
    slug: "ceos-message",
    title: "CEO's Message",
    eyebrow: "About Us · Leadership",
    shortSummary:
      "A personal commitment from CEO Salman Iqbal Memon to honest pricing, punctual hospitality, and dignified service for every guest visiting the Two Holy Cities.",
    image: salmanIqbalMemonPhoto,
    imageAlt: "Salman Iqbal Memon — Chief Executive Officer, Paradise Promises Group",
    imageAspect: "4/5",
    imageObjectPosition: "top",
    signature: {
      name: "Salman Iqbal Memon",
      role: "Chief Executive Officer (CEO) · Paradise Promises Group",
    },
    sections: [
      {
        heading: "Serving Guests of the Haramain as a Personal Trust",
        paragraphs: [
          "Assalam-o-Alaikum. When families travel from Pakistan, the Gulf, Europe, and across the world to perform Umrah or conduct business in Saudi Arabia, ground transport is often the very first experience they encounter after landing. We established Paradise Promises Travels & Tours around one clear principle: every promise made to a traveler before their flight must be fulfilled faithfully on the road.",
          "Over 11+ years of serving 50,000+ clients across Paradise Promises Group, we have learned that true hospitality is measured in quiet details—a driver waiting calmly after a delayed midnight flight, an air-conditioned cabin ready in peak summer heat, and patient luggage assistance for elderly parents stepping out near Masjid al-Haram or Masjid an-Nabawi.",
        ],
      },
      {
        heading: "Standing Behind Families & Partner Agencies Alike",
        paragraphs: [
          "Whether we are receiving a single couple at Jeddah Airport or synchronizing multi-coach itineraries for our B2B partner travel agencies, our Madinah leadership team oversees dispatch standards directly. We do not hide behind anonymous call centers or ambiguous pricing.",
          "Every route quote is put in writing, every vehicle in our 14-model lineup is matched honestly to passenger and suitcase needs, and our management remains directly accountable through our registered Saudi corporate entity.",
        ],
      },
      {
        heading: "Looking Ahead Across Saudi Arabia",
        paragraphs: [
          "As hospitality infrastructure across Makkah, Madinah, Jeddah, and Taif continues to grow, our commitment remains focused on reliability, respectful conduct, and clear human communication from your first WhatsApp message until your safe departure home.",
          "We are deeply grateful to every family and partner agency that has trusted us with their journeys, and we look forward to welcoming you to the Kingdom.",
        ],
      },
    ],
    pillarsHeading: "Leadership Commitments",
    pillars: [
      {
        title: "Keep Every Written Promise",
        description:
          "Quoted vehicles, pickup schedules, and agreed route stops are honored cleanly without last-minute surprises.",
      },
      {
        title: "Dignity for Elders & Families",
        description:
          "Unhurried pacing, wheelchair assistance on request, and courteous drivers trained in Haramain hospitality.",
      },
      {
        title: "Accountable Governance",
        description:
          `Direct leadership oversight from our Madinah office under CR No. ${siteConfig.commercialRegistrationNumber}.`,
      },
    ],
    highlights: [
      "Clear written confirmation before your flight departs",
      "Direct human support led by our Madinah advisory & operations team",
      "Consistent standards across private families and B2B agency groups",
      "11+ years serving Pakistani and international guests in KSA",
    ],
    faqs: [
      {
        id: "ceo-faq-1",
        question: "How can partner agencies connect with management for seasonal B2B contracts?",
        answer:
          "Reach out via our For Travel Agents (B2B) page, WhatsApp desk, or info@paradisepromisesgroup.com to speak directly with our corporate & operations managers.",
      },
    ],
    relatedSlugs: ["who-we-are", "mission-vision", "values-quality"],
    whatsappPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like to connect with your travel desk.",
  },
  {
    slug: "mission-vision",
    title: "Mission & Vision",
    eyebrow: "About Us · Purpose",
    shortSummary:
      "Delivering calm, organized, and transparent private ground transport across Saudi Arabia for pilgrims, families, and partner travel agencies.",
    image: heroPanoramicHejaz,
    imageAlt: "Sunlit Saudi mountain highway stretching across the Hejaz horizon",
    sections: [
      {
        heading: "Our Mission",
        paragraphs: [
          "Our mission is to eliminate travel friction for Umrah pilgrims, families, and executive visitors across Saudi Arabia by coordinating clean late-model private vehicles, route-experienced drivers, and responsive human communication from airport arrival through final departure.",
          "We aim to let pilgrims focus completely on worship, family reflection, and rest—knowing that every airport reception, Haramain Rail transfer, inter-city highway ride, and Ziyarat circuit is organized with quiet precision.",
        ],
      },
      {
        heading: "Our Vision",
        paragraphs: [
          "Our vision is to stand as the most trusted Saudi ground-transport partner for Pakistani and international travellers and Umrah tour operators across Jeddah, Makkah, Madinah, Taif, and Badr.",
          "By combining modern fleet variety with registered corporate accountability and genuine hospitality, we strive to set a lasting benchmark for how private pilgrim transport should feel.",
        ],
      },
      {
        heading: "How Purpose Translates to Daily Operations",
        paragraphs: [
          "Purpose means little unless felt on the road. Every booking begins with honest vehicle sizing, live flight monitoring, clean air-conditioned cabins, and clear coordination during our Saudi office hours.",
        ],
      },
    ],
    pillarsHeading: "Strategic Priorities",
    pillars: [
      {
        title: "Pilgrim-First Comfort",
        description:
          "Every route decision—from hotel drop-off access to optional Badr stops—puts family ease first.",
      },
      {
        title: "Modern Fleet Readiness",
        description:
          "Maintaining 14 distinct models from executive sedans to VIP SUVs and touring coaches for every group size.",
      },
      {
        title: "Long-Term Agency Trust",
        description:
          "Supporting our partner travel agencies season after season with synchronized multi-vehicle reliability.",
      },
    ],
    highlights: [
      "Hospitality rooted in clarity and punctuality",
      "Modern fleet upkeep across every vehicle class",
      "Long-term B2B agency partnerships built on reliability",
    ],
    faqs: [
      {
        id: "mv-faq-1",
        question: "Which Saudi cities does your mission cover?",
        answer:
          "We operate private ground transfers and Ziyarat across Makkah, Madinah, Jeddah, Taif, and Badr.",
      },
    ],
    relatedSlugs: ["values-quality", "who-we-are", "ceos-message"],
    whatsappPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like to discuss travel arrangements.",
  },
  {
    slug: "our-drivers",
    title: "Our Drivers & Standards",
    eyebrow: "About Us · Chauffeur Standards",
    shortSummary:
      "Courteous, route-experienced drivers familiar with Jeddah, Makkah, Madinah, Taif, Badr, and central Haram hotel access zones.",
    image: archVipArrival,
    imageAlt: "Private chauffeur welcoming arriving guests beside an executive vehicle in Saudi Arabia",
    sections: [
      {
        heading: "Local Mastery of Sacred & Regional Corridors",
        paragraphs: [
          "Driving near Masjid al-Haram and Masjid an-Nabawi—especially before Jumu'ah, Maghrib, and Ramadan peaks—requires deep familiarity with one-way hotel rings, security checkpoints, and permitted drop-off zones.",
          "Our drivers operate daily across Jeddah King Abdulaziz Airport (JED), Madinah Prince Mohammad Airport (MED), all Haramain High Speed Railway concourses, and historic Ziyarat landmarks in Makkah, Madinah, Taif, and Badr.",
        ],
      },
      {
        heading: "Courteous Conduct & Luggage Care",
        paragraphs: [
          "Every trip emphasizes calm highway speeds, tidy presentation, and respectful assistance when loading heavy family suitcases, wheelchairs, or strollers. Elders and children are never rushed during boarding or Ziyarat stops.",
          "Drivers stay connected directly with our Madinah dispatch desk so schedule adjustments or optional Miqat pauses are communicated smoothly.",
        ],
      },
      {
        heading: "Pre-Trip Vehicle Inspection Standards",
        paragraphs: [
          "Ahead of inter-city departures, vehicles undergo cabin cleanliness and air-conditioning checks tailored to Saudi Arabia's climate—ensuring cool, quiet comfort across every kilometer between Makkah and Madinah.",
        ],
      },
    ],
    pillarsHeading: "Chauffeur Service Standards",
    pillars: [
      {
        title: "Terminal & Hotel Expertise",
        description:
          "Smooth navigation of JED/MED arrival gates, Haramain stations, and central Markaziyah & Jabal Omar hotels.",
      },
      {
        title: "Calm Highway Driving",
        description:
          "Composed, steady highway pacing focused on passenger comfort and safety for families and seniors.",
      },
      {
        title: "Respectful Pilgrim Etiquette",
        description:
          "Patient waiting during Masjid Quba prayers, Miqat stops, and elder boarding without pressure.",
      },
    ],
    highlights: [
      "Familiarity with JED, MED, and Haramain Rail pickup zones",
      "Respectful luggage loading and elder-friendly pacing",
      "Well-maintained, air-conditioned late-model vehicles",
    ],
    faqs: [
      {
        id: "drv-faq-1",
        question: "How do I meet my driver at Jeddah or Madinah Airport?",
        answer:
          "Ahead of arrival, our dispatch desk coordinates your driver's contact and terminal meeting point over WhatsApp once your flight lands.",
      },
    ],
    relatedSlugs: ["why-choose-us", "customer-support", "values-quality"],
    whatsappPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like to reserve a private chauffeur.",
  },
  {
    slug: "customer-support",
    title: "Customer Support Desk",
    eyebrow: "About Us · Assistance",
    shortSummary:
      `Direct human coordination during Saudi office hours (${siteConfig.officeHours}) via WhatsApp, phone, and email for bookings and live itinerary updates.`,
    image: groupOfficeMedia.madinahExecutive.image,
    imageAlt: groupOfficeMedia.madinahExecutive.alt,
    sections: [
      {
        heading: "Direct Human Coordinators—Never Automated Loops",
        paragraphs: [
          `Operating directly from our Madinah office during ${siteConfig.officeHours}, our support coordinators handle inquiries across our two dedicated Travel lines (+966 57 279 7428 and +966 57 848 3140), WhatsApp booking desk, and ${siteConfig.contactEmail}.`,
          "Whether you are comparing sedans vs. family vans for six suitcases, adding a Badr stopover, or confirming an Umrah guide, you speak with real operations staff who know the exact corridors and vehicle inventory.",
        ],
      },
      {
        heading: "Pre-Arrival & On-Trip Schedule Adjustments",
        paragraphs: [
          "Travel plans occasionally shift—airlines reschedule flights, families decide to add a Taif day trip, or check-out timing moves around prayer hours. Sharing updates early with our desk lets us re-align your driver smoothly.",
          "For confirmed airport pickups, sharing your flight number enables our desk to monitor arrival status and coordinate driver dispatch accordingly.",
        ],
      },
      {
        heading: "Dedicated B2B Agency Support Channel",
        paragraphs: [
          "Partner travel agencies and group leaders receive streamlined manifest coordination across multiple arrivals, hotel moves, and Ziyarat coaches so group leaders stay focused on their pilgrims.",
        ],
      },
    ],
    pillarsHeading: "How Our Support Desk Helps",
    pillars: [
      {
        title: "Fast WhatsApp Quotes",
        description:
          "Send route, date, and group size to receive a clear written quote and vehicle recommendation.",
      },
      {
        title: "Flight & Rail Tracking",
        description:
          "Coordinated dispatch adjustments when airline arrivals at JED or MED shift unexpectedly.",
      },
      {
        title: "Madinah Desk Oversight",
        description:
          `Real coordinators reachable ${siteConfig.officeHours} by WhatsApp, phone, or email.`,
      },
    ],
    highlights: [
      `Office Hours: ${siteConfig.officeHours}`,
      "Direct WhatsApp & phone lines (+966 57 279 7428 / +966 57 848 3140)",
      "Written confirmations for single rides and full Round Trips",
      "Dedicated coordination for flight delays and itinerary adjustments",
    ],
    faqs: [
      {
        id: "sup-faq-1",
        question: "What is the fastest way to update my pickup time?",
        answer:
          "Message our official Travel WhatsApp desk (+966 57 279 7428) with your name and updated flight or hotel time as early as possible.",
      },
    ],
    relatedSlugs: ["why-choose-us", "our-drivers", "who-we-are"],
    whatsappPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, I need support with a travel inquiry.",
  },
  {
    slug: "values-quality",
    title: "Values, Quality & Integrity",
    eyebrow: "About Us · Principles",
    shortSummary:
      "Transparent written quotes, clean climate-controlled vehicles, and honest commitments on every family and agency booking.",
    image: archMadinahCourtyard,
    imageAlt: "Sunlit Madinah courtyard framed by warm Arabian limestone arches",
    sections: [
      {
        heading: "Integrity in Pricing & Vehicle Matching",
        paragraphs: [
          "Trust starts before the car ever arrives. We quote clearly in writing—naming the exact vehicle class, route legs, and any requested Ziyarat or stopovers—so families and agencies never encounter hidden fees at drop-off.",
          "If a family's luggage count exceeds a sedan's trunk comfortably, we advise honestly toward a Hyundai Staria, GMC Yukon XL, or Toyota Hiace rather than squeezing bags onto passengers' laps.",
        ],
      },
      {
        heading: "Consistent Cabin Quality Across Every Class",
        paragraphs: [
          "Whether a guest books a practical Toyota Camry, a flagship Mercedes-Benz S-Class, or a full-size touring bus, we hold every class to the same baseline: clean interiors, dependable Saudi-grade air conditioning, and punctual dispatch.",
        ],
      },
      {
        heading: "Respect, Privacy & Corporate Accountability",
        paragraphs: [
          `As a formally registered Saudi business (CR No. ${siteConfig.commercialRegistrationNumber}) with TGA Saudi Arabia, SECP Pakistan, and Chamber of Commerce registrations, we treat guest privacy, written commitments, and long-term reputation as non-negotiable.`,
        ],
      },
    ],
    pillarsHeading: "Core Quality Standards",
    pillars: [
      {
        title: "Honest Written Quotes",
        description:
          "Clear inclusions agreed upfront—no surprise charges upon arrival at your Makkah or Madinah hotel.",
      },
      {
        title: "Clean, Cool Cabins",
        description:
          "Prepared interiors and strong climate control inspected ahead of inter-city highway transfers.",
      },
      {
        title: "Privacy & Accountability",
        description:
          "100% private rides backed by registered Saudi operations and responsive leadership.",
      },
    ],
    highlights: [
      "Upfront written vehicle & route quotes",
      "Clean cabins prepared before every pickup",
      `Accountable corporate registration (CR ${siteConfig.commercialRegistrationNumber})`,
      "Honest vehicle sizing for family luggage comfort",
    ],
    faqs: [
      {
        id: "val-faq-1",
        question: "Are there any hidden charges after our quote is confirmed?",
        answer:
          "No. Your route, vehicle class, and any requested Badr or Miqat stopovers are agreed in writing before travel.",
      },
    ],
    relatedSlugs: ["mission-vision", "ceos-message", "who-we-are"],
    whatsappPrefill:
      "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like to request a quote.",
  },
];

export function getAllTravelAboutSubpages(): readonly TravelAboutSubpage[] {
  return travelAboutSubpages;
}

export function getAllTravelAboutSlugs(): readonly string[] {
  return travelAboutSubpages.map((item) => item.slug);
}

export function getTravelAboutBySlug(
  slug: string
): TravelAboutSubpage | undefined {
  return travelAboutSubpages.find((item) => item.slug === slug);
}

export function getRelatedTravelAbout(
  slugs: readonly string[]
): readonly TravelRelatedCardItem[] {
  return slugs
    .map((slug) => getTravelAboutBySlug(slug))
    .filter((item): item is TravelAboutSubpage => Boolean(item))
    .map((item) => ({
      title: item.title,
      eyebrow: item.eyebrow,
      summary: item.shortSummary,
      href: `/travel/about/${item.slug}`,
    }));
}
