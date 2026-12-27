import type { StaticImageData } from "next/image";
import audiA4Img from "@/public/images/travel/fleet/audi-a4.jpg";
import audiA6Img from "@/public/images/travel/fleet/audi-a6.jpg";
import bmw730iImg from "@/public/images/travel/fleet/bmw-730i.jpg";
import chevroletSuburbanImg from "@/public/images/travel/fleet/chevrolet-suburban.jpg";
import fordTaurusImg from "@/public/images/travel/fleet/ford-taurus.jpg";
import gmcYukonXlImg from "@/public/images/travel/fleet/gmc-yukon-xl.jpg";
import hyundaiSonataImg from "@/public/images/travel/fleet/hyundai-sonata.jpg";
import hyundaiStarexImg from "@/public/images/travel/fleet/hyundai-starex.jpg";
import hyundaiStariaImg from "@/public/images/travel/fleet/hyundai-staria.jpg";
import luxuryBusImg from "@/public/images/travel/fleet/luxury-bus.jpg";
import mercedesSClassImg from "@/public/images/travel/fleet/mercedes-benz-s-class.jpg";
import toyotaCamryImg from "@/public/images/travel/fleet/toyota-camry.jpg";
import toyotaCoasterImg from "@/public/images/travel/fleet/toyota-coaster.jpg";
import toyotaHiaceImg from "@/public/images/travel/fleet/toyota-hiace.jpg";
import type { FaqItem } from "@/types/common";
import type {
  TravelRelatedCardItem,
  TravelVehicleDetail,
} from "@/types/travel-pages";

interface VehicleSpecSeed {
  slug: string;
  name: string;
  category: string;
  categorySlug: TravelVehicleDetail["categorySlug"];
  tagline: string;
  shortSummary: string;
  image: StaticImageData;
  imageAlt: string;
  overviewParagraphs: readonly string[];
  specs: readonly { label: string; value: string }[];
  cabinFeatures: readonly string[];
  highlights: readonly string[];
  relatedSlugs: readonly string[];
  featured?: boolean;
}

const STANDARD_ROUTES = [
  "Jeddah Airport (JED) ↔ Makkah & Madinah hotels",
  "Madinah Airport (MED) ↔ Central Haram hotels",
  "Makkah ↔ Madinah direct inter-city highway (optional Badr stop)",
  "Haramain High Speed Railway station-to-hotel pickups",
  "Private Makkah, Madinah, Taif, Badr, and Jeddah Ziyarat tours",
] as const;

const CHAUFFEUR_STANDARDS = [
  "100% private reservation for your party—never shared",
  "Flight-tracked airport reception and hotel-door drop-off",
  "Climate-controlled cabin maintained for long Hejaz highway drives",
  "Written upfront quote agreed before your travel date",
] as const;

function buildVehicleFaqs(name: string): readonly FaqItem[] {
  return [
    {
      id: `${name}-faq-1`,
      question: `Is the ${name} suitable for our family luggage count?`,
      answer:
        "Share your exact number of adults, children, and large suitcases on WhatsApp so our coordinators confirm whether this class fits comfortably or recommend a larger van or SUV.",
    },
    {
      id: `${name}-faq-2`,
      question: `Can we book the ${name} for a complete Umrah Round Trip?`,
      answer:
        "Yes. You can reserve this vehicle for a single airport transfer, an inter-city ride, or a complete Round Trip A, B, or C itinerary.",
    },
  ];
}

const VEHICLE_SEEDS: readonly VehicleSpecSeed[] = [
  {
    slug: "toyota-camry",
    name: "Toyota Camry",
    category: "Sedans & Family Vans",
    categorySlug: "sedans",
    tagline: "Reliable Executive Sedan for Solo Travellers & Couples",
    shortSummary:
      "Quiet, air-conditioned private sedan ideal for couples, business travellers, and small families on airport and inter-city Saudi routes.",
    image: toyotaCamryImg,
    imageAlt: "Pearl white Toyota Camry executive sedan parked on a sunlit Saudi hotel courtyard",
    overviewParagraphs: [
      "The Toyota Camry is Saudi Arabia's proven highway sedan, prized for effortless air conditioning, composed ride suspension, and quiet cabin acoustics between Jeddah, Makkah, and Madinah.",
      "It pairs nimble hotel-zone maneuvering near Masjid al-Haram and Masjid an-Nabawi with dependable trunk capacity for couples and small families.",
    ],
    specs: [
      { label: "Body Class", value: "Executive Mid-Size Sedan" },
      { label: "Best Suited For", value: "Solo Guests & Couples" },
      { label: "Climate & Entry", value: "Dual-Zone AC · Easy Curb Access" },
      { label: "Luggage Bay", value: "Enclosed Rear Trunk" },
    ],
    cabinFeatures: [
      "Dedicated rear-seat air vents tuned for Saudi daytime heat",
      "Smooth long-wheelbase suspension for expressway cruising",
      "Quiet cabin suited to rest after international flights",
      "Private curb-side luggage loading at hotel entrances",
    ],
    highlights: [
      "Smooth highway ride between Jeddah, Makkah, and Madinah",
      "Comfortable rear seating for solo guests, couples, or small families",
      "Practical trunk space for standard travel suitcases",
    ],
    relatedSlugs: ["hyundai-sonata", "ford-taurus", "hyundai-staria"],
  },
  {
    slug: "hyundai-sonata",
    name: "Hyundai Sonata",
    category: "Sedans & Family Vans",
    categorySlug: "sedans",
    tagline: "Modern Mid-Size Sedan for City & Inter-City Rides",
    shortSummary:
      "Refined private sedan suited to airport receptions, Haramain station pickups, and Makkah–Madinah hotel transfers.",
    image: hyundaiSonataImg,
    imageAlt: "Pearl silver Hyundai Sonata sedan parked on a sunlit Arabian sandstone forecourt",
    overviewParagraphs: [
      "With generous rear legroom and a refined dashboard layout, the Hyundai Sonata delivers relaxed comfort on airport transfers from Jeddah (JED) and Madinah (MED).",
      "Its balanced ride height and responsive climate control keep city and inter-city drives calm for solo visitors and couples.",
    ],
    specs: [
      { label: "Body Class", value: "Modern Mid-Size Sedan" },
      { label: "Best Suited For", value: "Couples & Small Families" },
      { label: "Climate & Entry", value: "Dual-Zone AC · Low Step-In" },
      { label: "Luggage Bay", value: "Deep Enclosed Trunk" },
    ],
    cabinFeatures: [
      "Generous rear legroom for relaxed inter-city travel",
      "Rear cabin ventilation keeping back-row passengers cool",
      "Smooth highway insulation from road and wind noise",
      "Child-seat ready rear anchor points on advance request",
    ],
    highlights: [
      "Spacious rear legroom and dual-zone climate comfort",
      "Clean, quiet cabin for relaxed inter-city travel",
      "Ideal for couples and small family arrivals",
    ],
    relatedSlugs: ["toyota-camry", "ford-taurus", "hyundai-starex"],
  },
  {
    slug: "ford-taurus",
    name: "Ford Taurus",
    category: "Sedans & Family Vans",
    categorySlug: "sedans",
    tagline: "Full-Size Comfort Sedan for Highway Journeys",
    shortSummary:
      "Generous full-size sedan offering extra cabin width and luggage room for comfortable Jeddah, Makkah, and Madinah transfers.",
    image: fordTaurusImg,
    imageAlt: "Metallic black Ford Taurus full-size sedan beside sunlit Saudi sandstone arches",
    overviewParagraphs: [
      "Stepping up to a full-size sedan, the Ford Taurus provides noticeably wider rear shoulder room and a deeper trunk than compact or mid-size sedans.",
      "It is an ideal choice for executive travellers or small families carrying extra suitcases between Jeddah, Makkah, and Madinah.",
    ],
    specs: [
      { label: "Body Class", value: "Full-Size Executive Sedan" },
      { label: "Best Suited For", value: "Executives & Small Families" },
      { label: "Climate & Entry", value: "Multi-Zone AC · Wide Doors" },
      { label: "Luggage Bay", value: "Extended Full-Size Trunk" },
    ],
    cabinFeatures: [
      "Wide rear bench for comfortable three-hour highway stretches",
      "Heavy-duty cooling performance for summer midday arrivals",
      "Extended trunk geometry for larger family suitcases",
      "Composed braking and steady expressway cruising",
    ],
    highlights: [
      "Wide rear bench and composed highway suspension",
      "Strong air conditioning built for Saudi desert temperatures",
      "Well suited to executive solo travellers and small families",
    ],
    relatedSlugs: ["toyota-camry", "hyundai-sonata", "audi-a4"],
  },
  {
    slug: "hyundai-starex",
    name: "Hyundai Starex",
    category: "Sedans & Family Vans",
    categorySlug: "vans",
    tagline: "Practical Family Van with Generous Luggage Space",
    shortSummary:
      "Dependable multi-passenger family van built for Umrah families travelling together with suitcases and strollers.",
    image: hyundaiStarexImg,
    imageAlt: "Pearl white Hyundai H-1 Starex family van on a sunlit Arabian hotel plaza",
    overviewParagraphs: [
      "Designed around family practicality, the Hyundai Starex keeps parents, children, and elders together in a single spacious vehicle rather than splitting across two sedans.",
      "Dual-side sliding doors simplify boarding near busy hotel entrances, while the upright rear bay holds family luggage cleanly.",
    ],
    specs: [
      { label: "Body Class", value: "Multi-Row Family Van" },
      { label: "Best Suited For", value: "Families with Luggage" },
      { label: "Climate & Entry", value: "Roof Vents · Sliding Doors" },
      { label: "Luggage Bay", value: "Upright Rear Cargo Bay" },
    ],
    cabinFeatures: [
      "Overhead rear AC vents cooling every passenger row",
      "Wide sliding side doors helpful for elders and strollers",
      "High seating position offering clear sightseeing views",
      "Roomy cargo area for family suitcases and Zamzam cartons",
    ],
    highlights: [
      "Sliding door access ideal for elders and children",
      "Rear cargo area suited to family luggage and wheelchairs",
      "Comfortable multi-row climate vents across the cabin",
    ],
    relatedSlugs: ["hyundai-staria", "gmc-yukon-xl", "toyota-hiace"],
  },
  {
    slug: "hyundai-staria",
    name: "Hyundai Staria",
    category: "Sedans & Family Vans",
    categorySlug: "vans",
    tagline: "Modern Panoramic Family MPV for Umrah & Ziyarat",
    shortSummary:
      "Spacious, contemporary family van with wide windows, easy cabin entry, and ample room for multi-suitcase Umrah trips.",
    image: hyundaiStariaImg,
    imageAlt: "Glossy black Hyundai Staria MPV parked on a sunlit Saudi limestone courtyard",
    overviewParagraphs: [
      "One of the most requested vehicles in our fleet, the Hyundai Staria pairs a modern, whisper-quiet cabin with sweeping panoramic side glass—making Makkah, Madinah, and Taif mountain drives memorable for the whole family.",
      "Its low floor step and wide sliding doors make boarding effortless for elderly parents and wheelchair-assisted guests.",
    ],
    specs: [
      { label: "Body Class", value: "Modern Panoramic Family MPV" },
      { label: "Best Suited For", value: "Umrah Families & Elders" },
      { label: "Climate & Entry", value: "Multi-Zone AC · Low Step-In" },
      { label: "Luggage Bay", value: "Flexible Rear Family Cargo" },
    ],
    cabinFeatures: [
      "Expansive panoramic windows ideal for Ziyarat sightseeing",
      "Low step-in height designed for senior family members",
      "Quiet MPV ride quality with rear climate controls",
      "Generous cabin and luggage layout for Round-Trip circuits",
    ],
    highlights: [
      "Wide panoramic windows for scenic Taif and Ziyarat drives",
      "Low step-in height helpful for elderly family members",
      "Generous cabin and luggage room for family round trips",
    ],
    relatedSlugs: ["hyundai-starex", "gmc-yukon-xl", "toyota-hiace"],
    featured: true,
  },
  {
    slug: "gmc-yukon-xl",
    name: "GMC Yukon XL",
    category: "VIP SUVs & Group Coaches",
    categorySlug: "suvs-coaches",
    tagline: "Flagship Extended-Wheelbase VIP SUV",
    shortSummary:
      "Our flagship VIP family SUV combining commanding highway poise, third-row comfort, and deep rear luggage capacity.",
    image: gmcYukonXlImg,
    imageAlt: "Glossy black GMC Yukon XL VIP SUV parked on sunlit stone paving",
    overviewParagraphs: [
      "The extended-wheelbase GMC Yukon XL is the gold standard for VIP family travel across Saudi Arabia. Unlike standard-length SUVs, the XL body preserves substantial luggage depth even with all three rows occupied.",
      "Plush leather seating, tri-zone climate control, and effortless V8 highway composure turn the Makkah–Madinah journey into a calm, private retreat.",
    ],
    specs: [
      { label: "Body Class", value: "Extended-Wheelbase VIP SUV" },
      { label: "Best Suited For", value: "VIP Families & Executives" },
      { label: "Climate & Entry", value: "Tri-Zone AC · Power Tailgate" },
      { label: "Luggage Bay", value: "Extended XL Cargo Bay" },
    ],
    cabinFeatures: [
      "Extended rear cargo floor even with third row in use",
      "Tri-zone automatic climate control for front and rear rows",
      "Acoustic glass and plush suspension over long highways",
      "Prestigious arrival presence at Haramain hotels & VIP terminals",
    ],
    highlights: [
      "Extended-length cargo bay accommodating full family luggage",
      "Quiet, plush multi-zone interior for Makkah–Madinah highways",
      "Popular choice for VIP families, elders, and executive delegations",
    ],
    relatedSlugs: ["chevrolet-suburban", "hyundai-staria", "mercedes-benz-s-class"],
    featured: true,
  },
  {
    slug: "chevrolet-suburban",
    name: "Chevrolet Suburban",
    category: "VIP SUVs & Group Coaches",
    categorySlug: "suvs-coaches",
    tagline: "Full-Size VIP SUV for Families & Executives",
    shortSummary:
      "Spacious American full-size SUV offering comfortable three-row seating and generous suitcase room across all Saudi corridors.",
    image: chevroletSuburbanImg,
    imageAlt: "Glossy black Chevrolet Suburban VIP SUV on a sunlit Arabian hotel driveway",
    overviewParagraphs: [
      "Sharing its extended full-size architecture with Saudi Arabia's premier executive fleets, the Chevrolet Suburban handles families, strollers, and long-haul suitcases without compromising cabin comfort.",
      "Ideal for airport arrivals at Jeddah (JED) and Madinah (MED), complete Round-Trip Umrah circuits, and full-day Taif excursions.",
    ],
    specs: [
      { label: "Body Class", value: "Full-Size Extended VIP SUV" },
      { label: "Best Suited For", value: "Families & VIP Groups" },
      { label: "Climate & Entry", value: "Tri-Zone AC · Wide Step" },
      { label: "Luggage Bay", value: "Deep Three-Row Cargo Bay" },
    ],
    cabinFeatures: [
      "Generous third-row legroom paired with deep rear cargo space",
      "Dedicated overhead vents across second and third rows",
      "Stable, quiet highway ride between Makkah and Madinah",
      "Spacious interior accommodating child seats comfortably",
    ],
    highlights: [
      "Generous cargo length behind the third row",
      "Smooth long-distance ride between Jeddah, Makkah, and Madinah",
      "Ideal for families prioritizing space and privacy",
    ],
    relatedSlugs: ["gmc-yukon-xl", "hyundai-staria", "bmw-730i"],
  },
  {
    slug: "toyota-hiace",
    name: "Toyota Hiace",
    category: "VIP SUVs & Group Coaches",
    categorySlug: "suvs-coaches",
    tagline: "High-Roof Group Van for Extended Families & Tours",
    shortSummary:
      "High-roof group commuter van suited to extended families, small Umrah groups, and Ziyarat delegations.",
    image: toyotaHiaceImg,
    imageAlt: "Crisp white high-roof Toyota Hiace commuter van on a sunlit Saudi courtyard",
    overviewParagraphs: [
      "When two or three generations travel together, the high-roof Toyota Hiace keeps the entire extended family united in one vehicle with room to stand slightly while boarding.",
      "Configured with strong multi-vent cooling and flexible rear seating/luggage layouts, it handles airport transfers, Ziyarat circuits, and B2B group movements reliably.",
    ],
    specs: [
      { label: "Body Class", value: "High-Roof Group Commuter Van" },
      { label: "Best Suited For", value: "Extended Families & Small Groups" },
      { label: "Climate & Entry", value: "Full-Cabin Roof AC · High Roof" },
      { label: "Luggage Bay", value: "Dedicated Group Luggage Zone" },
    ],
    cabinFeatures: [
      "High-roof headroom making entry easier for elders",
      "Individual overhead AC vents along every seating row",
      "Trusted Toyota reliability across desert highway corridors",
      "Popular for B2B Umrah groups and multi-family Ziyarat",
    ],
    highlights: [
      "High-roof interior making boarding comfortable for groups",
      "Strong air conditioning across every passenger row",
      "Popular for family Ziyarat circuits and B2B group arrivals",
    ],
    relatedSlugs: ["toyota-coaster", "hyundai-staria", "luxury-bus"],
  },
  {
    slug: "toyota-coaster",
    name: "Toyota Coaster",
    category: "VIP SUVs & Group Coaches",
    categorySlug: "suvs-coaches",
    tagline: "Mid-Size Group Coach for Organized Umrah Parties",
    shortSummary:
      "Coordinated group coach designed for organized Umrah delegations, community groups, and travel agency departures.",
    image: toyotaCoasterImg,
    imageAlt: "White Toyota Coaster mid-size minibus coach with gold trim on a Saudi forecourt",
    overviewParagraphs: [
      "The Toyota Coaster bridges the gap between commuter vans and full-size touring buses—offering organized Umrah parties, scholar-led groups, and corporate delegations dedicated aisle seating under one driver.",
      "Experienced chauffeurs coordinate hotel drop-off zones and Ziyarat parking smoothly so the group stays together.",
    ],
    specs: [
      { label: "Body Class", value: "Mid-Size Group Minibus Coach" },
      { label: "Best Suited For", value: "Organized Umrah & Agency Groups" },
      { label: "Climate & Entry", value: "Heavy-Duty Coach AC · Center Aisle" },
      { label: "Luggage Bay", value: "Rear & Overhead Group Storage" },
    ],
    cabinFeatures: [
      "Center aisle layout for organized group boarding",
      "Heavy-duty roof-mounted coach air conditioning",
      "Wide panoramic windows for group Ziyarat commentary",
      "Supported by B2B dispatch coordination",
    ],
    highlights: [
      "Keeps medium-sized Umrah groups travelling together in one vehicle",
      "Dedicated driver experienced with Makkah and Madinah group zones",
      "Available for full round-trip packages and Ziyarat schedules",
    ],
    relatedSlugs: ["toyota-hiace", "luxury-bus", "hyundai-staria"],
  },
  {
    slug: "luxury-bus",
    name: "Luxury Group Bus",
    category: "VIP SUVs & Group Coaches",
    categorySlug: "suvs-coaches",
    tagline: "Full-Size Touring Coach for Large Delegations & Agencies",
    shortSummary:
      "Full-size air-conditioned touring coach with under-floor luggage bays for large Umrah groups and B2B travel agencies.",
    image: luxuryBusImg,
    imageAlt: "Modern white full-size touring coach bus with gold accent on a Saudi boulevard",
    overviewParagraphs: [
      "Built for large Umrah caravans, institutional delegations, and B2B travel agency contracts, our Luxury Group Bus pairs high-deck reclining passenger seating with spacious under-floor luggage compartments.",
      "Multiple coaches can be allocated simultaneously for coordinated JED/MED airport arrivals and inter-city movements.",
    ],
    specs: [
      { label: "Body Class", value: "Full-Size Touring Coach" },
      { label: "Best Suited For", value: "Large Delegations & Tour Operators" },
      { label: "Climate & Entry", value: "High-Capacity Coach HVAC" },
      { label: "Luggage Bay", value: "Under-Floor Group Luggage Bays" },
    ],
    cabinFeatures: [
      "Dedicated under-floor compartments separating suitcases from cabin",
      "High-deck reclining seats for comfortable inter-city rest",
      "Overhead reading lights and panoramic tinted touring glass",
      "Multi-coach B2B scheduling available year-round",
    ],
    highlights: [
      "Dedicated under-floor luggage compartments for group suitcases",
      "Comfortable reclining seating for inter-city Makkah–Madinah runs",
      "Available for B2B agency contracts and multi-bus schedules",
    ],
    relatedSlugs: ["toyota-coaster", "toyota-hiace", "gmc-yukon-xl"],
  },
  {
    slug: "mercedes-benz-s-class",
    name: "Mercedes-Benz S-Class",
    category: "Executive Luxury",
    categorySlug: "luxury",
    tagline: "Flagship Chauffeur Saloon for VIP Arrivals",
    shortSummary:
      "First-class executive saloon delivering serene cabin quietness and prestigious arrival across Jeddah, Makkah, and Madinah.",
    image: mercedesSClassImg,
    imageAlt: "Obsidian black Mercedes-Benz S-Class flagship saloon at a sunlit Saudi hotel entrance",
    overviewParagraphs: [
      "When only the benchmark in chauffeured luxury will do, the Mercedes-Benz S-Class provides whisper-quiet acoustic insulation, air suspension, and generous rear lounge legroom.",
      "Preferred by VIP guests, executives, and diplomats travelling between private terminals, luxury Haram hotels, and Jeddah.",
    ],
    specs: [
      { label: "Body Class", value: "Flagship Luxury Chauffeur Saloon" },
      { label: "Best Suited For", value: "VIP Guests & Senior Executives" },
      { label: "Climate & Entry", value: "Multi-Zone Luxury Climate · Air Ride" },
      { label: "Luggage Bay", value: "Tailored Saloon Trunk" },
    ],
    cabinFeatures: [
      "Whisper-quiet rear executive seating with air-cushion ride",
      "Multi-zone rear cabin climate and sun-shade privacy",
      "Discreet, punctual chauffeur reception at arrivals",
      "Refined arrival presentation at five-star Haramain properties",
    ],
    highlights: [
      "Whisper-quiet rear executive cabin for rested arrivals",
      "Attentive chauffeur protocol at VIP terminals and luxury hotels",
      "Tailored for diplomats, corporate executives, and VIP families",
    ],
    relatedSlugs: ["bmw-730i", "audi-a6", "gmc-yukon-xl"],
    featured: true,
  },
  {
    slug: "bmw-730i",
    name: "BMW 730i",
    category: "Executive Luxury",
    categorySlug: "luxury",
    tagline: "Executive Luxury Saloon for Discerning Guests",
    shortSummary:
      "Poised German luxury saloon combining rear-seat comfort with smooth high-speed inter-city cruising.",
    image: bmw730iImg,
    imageAlt: "Dark sapphire black BMW 730i luxury saloon on a sunlit Arabian stone plaza",
    overviewParagraphs: [
      "The BMW 730i blends dynamic German highway poise with an indulgent rear passenger cabin suited to both short airport runs and full Makkah–Madinah journeys.",
      "Guests enjoy hushed interior acoustics, plush leather seating, and attentive door-to-door chauffeur service.",
    ],
    specs: [
      { label: "Body Class", value: "Full-Size Luxury Saloon" },
      { label: "Best Suited For", value: "VIP Pilgrims & Corporate Guests" },
      { label: "Climate & Entry", value: "Four-Zone Climate · Soft-Close" },
      { label: "Luggage Bay", value: "Executive Rear Trunk" },
    ],
    cabinFeatures: [
      "Generous rear executive legroom with plush seating",
      "Four-zone climate comfort tailored to individual preferences",
      "Composed long-distance stability on Saudi expressways",
      "Private terminal and hotel lobby coordination",
    ],
    highlights: [
      "Refined rear cabin space and climate comfort",
      "Discrete chauffeur-driven airport and hotel transfers",
      "Ideal for executive visits and private VIP pilgrimages",
    ],
    relatedSlugs: ["mercedes-benz-s-class", "audi-a6", "gmc-yukon-xl"],
  },
  {
    slug: "audi-a6",
    name: "Audi A6",
    category: "Executive Luxury",
    categorySlug: "luxury",
    tagline: "Understated Executive Saloon for Business & Family Travel",
    shortSummary:
      "Sleek business-class saloon well suited to Jeddah corporate transfers, Haramain station pickups, and Makkah–Madinah rides.",
    image: audiA6Img,
    imageAlt: "Silver-grey Audi A6 executive saloon parked in a sunlit Saudi limestone courtyard",
    overviewParagraphs: [
      "The Audi A6 offers understated European refinement for corporate visitors and couples seeking a step above standard sedans without full limousine length.",
      "Its poised suspension and crisp interior finish make Jeddah business trips and Haramain Rail pickups effortless.",
    ],
    specs: [
      { label: "Body Class", value: "Business-Class Executive Saloon" },
      { label: "Best Suited For", value: "Business Travellers & Couples" },
      { label: "Climate & Entry", value: "Multi-Zone AC · Acoustic Cabin" },
      { label: "Luggage Bay", value: "Wide Executive Trunk" },
    ],
    cabinFeatures: [
      "Refined, understated European interior finish",
      "Smooth expressway stability with low cabin road noise",
      "Well-proportioned trunk for business or Umrah luggage",
      "Punctual private pickup at airports and rail stations",
    ],
    highlights: [
      "Composed ride quality and refined interior finish",
      "Practical trunk space paired with executive comfort",
      "Ideal for solo executives and couples",
    ],
    relatedSlugs: ["audi-a4", "bmw-730i", "mercedes-benz-s-class"],
  },
  {
    slug: "audi-a4",
    name: "Audi A4",
    category: "Executive Luxury",
    categorySlug: "luxury",
    tagline: "Agile Premium Saloon for Solo & Couple Transfers",
    shortSummary:
      "Compact luxury saloon ideal for solo business guests and couples seeking refined point-to-point transfers.",
    image: audiA4Img,
    imageAlt: "Metallic silver Audi A4 premium saloon on a sunlit Arabian limestone forecourt",
    overviewParagraphs: [
      "Crisp, agile, and well suited to individual business guests or couples, the Audi A4 delivers premium European cabin quality on airport pickups, Haramain Rail transfers, and city appointments.",
    ],
    specs: [
      { label: "Body Class", value: "Premium Compact Executive Saloon" },
      { label: "Best Suited For", value: "Solo Executives & Couples" },
      { label: "Climate & Entry", value: "Automatic Climate · City Agile" },
      { label: "Luggage Bay", value: "Compact Saloon Trunk" },
    ],
    cabinFeatures: [
      "Nimble maneuverability around busy city and hotel districts",
      "Refined European seating ergonomics and climate control",
      "Ideal for light-luggage business and airport transfers",
      "100% private reservation with dedicated chauffeur",
    ],
    highlights: [
      "Nimble city handling with premium European cabin ergonomics",
      "Efficient choice for Jeddah and Madinah airport pickups",
      "Private door-to-door service with dedicated driver",
    ],
    relatedSlugs: ["audi-a6", "toyota-camry", "ford-taurus"],
  },
];

const ALL_VEHICLES: readonly TravelVehicleDetail[] = VEHICLE_SEEDS.map((seed) => ({
  ...seed,
  recommendedRoutes: STANDARD_ROUTES,
  chauffeurStandards: CHAUFFEUR_STANDARDS,
  faqs: buildVehicleFaqs(seed.name),
  whatsappPrefill: `Assalam-o-Alaikum Paradise Promises Travels & Tours, please share availability and a quote for the ${seed.name}.`,
}));

export function getAllTravelVehicles(): readonly TravelVehicleDetail[] {
  return ALL_VEHICLES;
}

export function getAllTravelVehicleSlugs(): readonly string[] {
  return ALL_VEHICLES.map((item) => item.slug);
}

export function getTravelVehicleBySlug(
  slug: string
): TravelVehicleDetail | undefined {
  return ALL_VEHICLES.find((item) => item.slug === slug);
}

export function getRelatedTravelVehicles(
  slugs: readonly string[]
): readonly TravelRelatedCardItem[] {
  return slugs
    .map((slug) => getTravelVehicleBySlug(slug))
    .filter((item): item is TravelVehicleDetail => Boolean(item))
    .map((item) => ({
      title: item.name,
      eyebrow: item.category,
      summary: item.tagline,
      href: `/travel/fleet/${item.slug}`,
    }));
}

export function getTravelFleetGroups() {
  const categories = [
    { id: "sedans", label: "Executive Sedans" },
    { id: "vans", label: "Family Vans & MPVs" },
    { id: "suvs-coaches", label: "VIP SUVs & Group Coaches" },
    { id: "luxury", label: "Executive Luxury Saloons" },
  ] as const;

  return categories.map((cat) => ({
    ...cat,
    vehicles: ALL_VEHICLES.filter((v) => v.categorySlug === cat.id),
  }));
}
