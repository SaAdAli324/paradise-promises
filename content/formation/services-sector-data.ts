import type { FormationServiceDetail } from "@/types/formation-pages";

const SECTOR_FEE_NOTE =
  "Advisory scope is confirmed in writing after reviewing your business activity codes, premises status, and shareholder documentation.";
const SECTOR_GOV_NOTE =
  "Official Saudi ministry and municipal charges (MISA, Ministry of Commerce / Saudi Business Center, Ejar, Balady, Salamah, TGA Naql, REGA, and Ministry of Tourism) are paid separately at official receipts.";
const SECTOR_TIMELINE_NOTE =
  "Timelines depend on sector regulator review queues, premises/lease readiness, and document attestations; a clear milestone schedule is confirmed upfront.";

export const sectorServicesData: readonly FormationServiceDetail[] = [
  {
    slug: "transport-license",
    title: "Transport License",
    shortSummary:
      "MISA & Commercial Registration transport activity setup paired with Transport General Authority (TGA) Naql operational permitting for road freight, courier, and fleet operators.",
    icon: "truck",
    whatItIs:
      "End-to-end corporate formation and Transport General Authority (TGA) licensing coordination across MISA, the Ministry of Commerce, Balady and Civil Defense facility clearances, and the Naql portal for cargo haulage, cold-chain logistics, courier delivery, freight forwarding, and passenger transport operators.",
    whoNeedsIt: [
      "Road freight, heavy haulage, and cold-chain cargo operators entering the Saudi market.",
      "Last-mile parcel courier and e-commerce delivery fleet companies.",
      "Freight forwarders and transport brokers establishing licensed Saudi entities.",
      "Corporate passenger and specialized fleet operators scaling compliant operations.",
    ],
    whatsIncluded: [
      {
        title: "TGA Naql & ISIC4 alignment",
        description:
          "Verify exact Naql license track, fleet minimums, and approved transport ISIC4 codes before filing.",
        icon: "compass",
      },
      {
        title: "MISA & transport CR setup",
        description:
          "Manage MISA investment registration and Commercial Registration bearing the required transport activities.",
        icon: "award",
      },
      {
        title: "Depot, Ejar & Balady clearance",
        description:
          "Coordinate registered Ejar office/yard leases alongside Balady municipal and Civil Defense safety permits.",
        icon: "stamp",
      },
      {
        title: "Naql permit & fleet onboarding",
        description:
          "Prepare and submit the TGA Naql operational license file and guide initial vehicle and driver enrollment.",
        icon: "truck",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Verify TGA Naql activity & fleet criteria",
        description:
          "Confirm exact Naql category rules, capital thresholds, and fleet or facility prerequisites.",
      },
      {
        number: "02",
        title: "MISA license & transport CR",
        description:
          "Secure foreign investment registration and issue Commercial Registration with matching transport ISIC4 codes.",
      },
      {
        number: "03",
        title: "Physical depot/office Ejar lease",
        description:
          "Register a compliant commercial office or transport yard lease on Ejar and activate National Address.",
      },
      {
        number: "04",
        title: "Balady & Civil Defense clearance",
        description:
          "Obtain municipal Balady licensing and Civil Defense (Salamah) safety approval for the operating premises.",
      },
      {
        number: "05",
        title: "Naql operational permit & activation",
        description:
          "Submit the TGA Naql operational application and register operating vehicles and drivers.",
      },
    ],
    documentsRequired: [
      "Active or planned MISA investment license and Commercial Registration bearing transport ISIC4 codes.",
      "Attested parent-company incorporation records and audited financials (where foreign corporate shareholders apply).",
      "Registered Ejar commercial lease contract for an approved Saudi office or transport yard.",
      "Valid Balady municipal commercial license and Civil Defense (Salamah) fire-safety clearance.",
      "Fleet vehicle registration, insurance, and operational readiness dossier for Naql submission.",
    ],
    timeAndCost: {
      timelineLabel: "Typical timeline",
      timelineNote: SECTOR_TIMELINE_NOTE,
      pricingLabel: "Advisory scope",
      pricingNote: SECTOR_FEE_NOTE,
      governmentFeesNote: SECTOR_GOV_NOTE,
    },
    faqs: [
      {
        id: "trn-1",
        question: "Can a logistics firm operate commercial trucks with only a CR?",
        answer:
          "No. A Commercial Registration establishes the legal entity, while active road transport operations require an operational TGA permit issued via the Naql portal.",
      },
      {
        id: "trn-2",
        question: "Is a physical Saudi office or depot required for a TGA license?",
        answer:
          "Yes. TGA operational permitting generally requires a registered commercial office or transport yard supported by Ejar, Balady, and Civil Defense clearances.",
      },
      {
        id: "trn-3",
        question: "Do freight brokerage, courier delivery, and trucking follow different rules?",
        answer:
          "Yes. Freight brokerage, general road cargo, parcel courier, and passenger transport each carry distinct Naql permit criteria, fleet thresholds, and facility rules.",
      },
      {
        id: "trn-4",
        question: "Can foreign investors hold 100% ownership in Saudi logistics companies?",
        answer:
          "Qualifying transport and logistics activities permit 100% foreign ownership via MISA, subject to meeting sector operational requirements.",
      },
    ],
    relatedSlugs: ["balady-license", "company-formation", "pro-services"],
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    shortSummary:
      "Saudi real estate company setup and Real Estate General Authority (REGA) compliance covering brokerage (FAL), Ejar, Wafi off-plan development, and property management.",
    icon: "building",
    whatItIs:
      "Structured corporate incorporation and regulatory licensing coordination for real estate developers, property managers, commercial leasing entities, and REGA-regulated services—combining MISA and Commercial Registration setup with REGA frameworks (FAL, Ejar, Wafi) and upfront non-Saudi property ownership checks.",
    whoNeedsIt: [
      "Real estate developers executing qualifying residential or commercial projects in Saudi Arabia.",
      "Property and facility management companies operating commercial or residential portfolios.",
      "Real estate brokerage, valuation, and marketing ventures requiring FAL compliance.",
      "International investors verifying non-Saudi ownership laws and Makkah/Madinah geographic rules.",
    ],
    whatsIncluded: [
      {
        title: "REGA & geographic eligibility check",
        description:
          "Review non-Saudi property restrictions (including Makkah and Madinah rules) and activity boundaries.",
        icon: "scale",
      },
      {
        title: "MISA & CR real estate setup",
        description:
          "Coordinate foreign investment licensing and Commercial Registration under approved real estate ISIC4 codes.",
        icon: "landmark",
      },
      {
        title: "FAL, Ejar & Wafi registration",
        description:
          "Guide operational onboarding across REGA brokerage (FAL), electronic tenancy (Ejar), and off-plan (Wafi) portals.",
        icon: "file-check",
      },
      {
        title: "Compliance & contract readiness",
        description:
          "Align Articles of Association, municipal premises records, and ongoing REGA governance obligations.",
        icon: "shield-check",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Confirm activity scope & city eligibility",
        description:
          "Verify whether activities fall under contracting, property management, or development and confirm city rules.",
      },
      {
        number: "02",
        title: "Corporate document audit",
        description:
          "Review attested parent records, financial standing, and project feasibility summaries prior to filing.",
      },
      {
        number: "03",
        title: "MISA & Commercial Registration",
        description:
          "Obtain foreign investment authorization and issue the Saudi Commercial Registration certificate.",
      },
      {
        number: "04",
        title: "Commercial office & Balady setup",
        description:
          "Register the physical office lease on Ejar, activate National Address, and secure Balady municipal approval.",
      },
      {
        number: "05",
        title: "REGA, FAL, Ejar & Wafi activation",
        description:
          "Sequence the applicable REGA operational approvals before launching leasing, brokerage, or sales.",
      },
    ],
    documentsRequired: [
      "Attested parent corporate registration and financial standing records (where a foreign corporate shareholder applies).",
      "Project or activity brief confirming target Saudi city, development scope, and ownership plan.",
      "Shareholder and General Manager passport copies, authorizing resolutions, and certified Arabic translations.",
      "Registered Ejar commercial office lease and National Address confirmation.",
      "Qualification credentials where staff or entities apply for regulated REGA brokerage roles.",
    ],
    timeAndCost: {
      timelineLabel: "Typical timeline",
      timelineNote: SECTOR_TIMELINE_NOTE,
      pricingLabel: "Advisory scope",
      pricingNote: SECTOR_FEE_NOTE,
      governmentFeesNote: SECTOR_GOV_NOTE,
    },
    faqs: [
      {
        id: "res-1",
        question: "How does construction contracting differ from real estate development?",
        answer:
          "Building on contract for third-party landowners falls under Contracting (MISA Services), whereas developing, holding, or marketing property as principal falls under Real Estate and REGA rules.",
      },
      {
        id: "res-2",
        question: "Do Makkah and Madinah carry special restrictions for non-Saudi entities?",
        answer:
          "Yes. Non-Saudi ownership and selected real estate activities within Makkah and Madinah boundaries follow specific statutory restrictions that we verify before filing.",
      },
      {
        id: "res-3",
        question: "What do FAL, Ejar, and Wafi cover under REGA?",
        answer:
          "FAL licenses real estate brokerage and marketing professionals/firms, Ejar governs official tenancy contracts, and Wafi regulates off-plan property development and sales.",
      },
      {
        id: "res-4",
        question: "Can foreign investors establish property management companies in Saudi Arabia?",
        answer:
          "Yes—facility and property management structures can be established through MISA and Commercial Registration, paired with applicable REGA operational registrations.",
      },
    ],
    relatedSlugs: ["balady-license", "company-formation", "compliance-services"],
  },
  {
    slug: "balady-license",
    title: "Balady License",
    shortSummary:
      "MOMRAH municipal commercial licensing (Balady / Baldiya) covering zoning checks, Ejar lease verification, Civil Defense (Salamah) fire safety, and annual renewals.",
    icon: "stamp",
    whatItIs:
      "Coordination of Saudi commercial municipal licensing through the Ministry of Municipalities and Housing (MOMRAH) Balady platform—connecting your Commercial Registration, registered Ejar lease, local zoning rules, and Civil Defense (Salamah) safety clearance so your physical office, retail store, warehouse, or hospitality venue can operate legally.",
    whoNeedsIt: [
      "Newly incorporated Saudi companies leasing their first physical office, showroom, or retail premises.",
      "Restaurants, cafes, clinics, salons, and warehouses requiring inspected Balady and Salamah approvals.",
      "Logistics, travel, and real estate firms needing an active Balady permit as a prerequisite for sector licenses.",
      "Operating businesses managing annual Balady renewals, signage permits, or office relocations.",
    ],
    whatsIncluded: [
      {
        title: "Zoning & premises check",
        description:
          "Verify municipal zoning suitability for your exact CR activity before you sign a commercial lease.",
        icon: "compass",
      },
      {
        title: "Ejar & CR activity alignment",
        description:
          "Confirm your registered Ejar commercial lease and CR activity codes match MOMRAH portal rules.",
        icon: "file-check",
      },
      {
        title: "Civil Defense (Salamah) readiness",
        description:
          "Coordinate fire-safety equipment, approved maintenance contracts, and Salamah technical reports.",
        icon: "shield-check",
      },
      {
        title: "Balady issuance & renewals",
        description:
          "Submit Balady license and signage applications, track inspections, and manage annual renewals.",
        icon: "stamp",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Verify site zoning & CR activity match",
        description:
          "Confirm the commercial property zoning permits your registered ISIC4 business activity.",
      },
      {
        number: "02",
        title: "Register commercial lease on Ejar",
        description:
          "Ensure the landlord and tenant execute an official attested commercial lease on the Ejar network.",
      },
      {
        number: "03",
        title: "Secure Civil Defense (Salamah) clearance",
        description:
          "Install required safety equipment and obtain Salamah approval from an accredited safety office or officer.",
      },
      {
        number: "04",
        title: "Submit Balady application & settle fees",
        description:
          "Upload CR, Ejar, Salamah, and premises details on Balady (or Saudi Business Center) and pay the municipal SADAD bill.",
      },
      {
        number: "05",
        title: "Receive Balady permit & track renewals",
        description:
          "Issue the active municipal license, obtain signage approval if applicable, and maintain renewal dates.",
      },
    ],
    documentsRequired: [
      "Active Commercial Registration (CR) matching the physical premises activity.",
      "Officially registered Ejar commercial lease contract (or property title deed).",
      "Valid Civil Defense (Salamah) safety certificate and maintenance contract where required.",
      "Premises photographs, shopfront signage dimensions, and National Address details.",
      "Sector-specific clearances (such as SFDA or health certificates) for food, medical, or regulated trades.",
    ],
    timeAndCost: {
      timelineLabel: "Typical timeline",
      timelineNote: SECTOR_TIMELINE_NOTE,
      pricingLabel: "Advisory scope",
      pricingNote: SECTOR_FEE_NOTE,
      governmentFeesNote: SECTOR_GOV_NOTE,
    },
    faqs: [
      {
        id: "bal-1",
        question: "Why is an Ejar-registered lease required instead of a paper rental contract?",
        answer:
          "MOMRAH's Balady portal verifies your legal right to occupy the commercial premises electronically through Ejar. Unregistered paper contracts are generally rejected.",
      },
      {
        id: "bal-2",
        question: "What is the difference between instant Balady licenses and inspected licenses?",
        answer:
          "Low-risk commercial offices and retail activities may receive instant provisional issuance subject to compliance, while restaurants, warehouses, and high-risk venues require prior technical or Civil Defense inspection.",
      },
      {
        id: "bal-3",
        question: "How does Civil Defense (Salamah) connect to Balady issuance and renewal?",
        answer:
          "An active Salamah fire-safety certificate is a mandatory prerequisite before Balady will issue or renew commercial municipal licenses for most physical premises.",
      },
      {
        id: "bal-4",
        question: "Can a virtual address qualify for a physical retail or depot Balady license?",
        answer:
          "No. Physical retail outlets, offices requiring walk-in permits, warehouses, and sector-licensed sites require a real commercial Ejar lease matching municipal zoning.",
      },
    ],
    relatedSlugs: ["business-setup", "transport-license", "travel-and-tour"],
  },
  {
    slug: "travel-and-tour",
    title: "Travel & Tour",
    shortSummary:
      "Saudi travel agency, tour operator, and tourism business licensing coordinated across MISA, Ministry of Commerce, Balady, and the Ministry of Tourism.",
    icon: "globe-2",
    whatItIs:
      "End-to-end corporate formation and operational licensing support for travel agencies, inbound and outbound tour operators, and tourism service providers entering Saudi Arabia—sequencing 100% foreign-owned MISA registration, tourism CR issuance, physical office Balady licensing, and Ministry of Tourism electronic portal approval.",
    whoNeedsIt: [
      "International travel agencies opening retail ticketing, hotel, and holiday booking desks in Saudi Arabia.",
      "Inbound tour operators designing curated Saudi itineraries, desert excursions, and ground logistics.",
      "Corporate travel management and hospitality service groups expanding under Vision 2030 tourism growth.",
      "Founders seeking clarity on Ministry of Tourism license tiers, bank guarantee rules, and compliance portals.",
    ],
    whatsIncluded: [
      {
        title: "Tourism category & ISIC4 review",
        description:
          "Confirm whether Travel Agency, Tour Operations, or General Tourism licensing best matches your services.",
        icon: "globe-2",
      },
      {
        title: "MISA & tourism CR formation",
        description:
          "Coordinate 100% foreign-owned MISA investment registration and CR with approved tourism activity codes.",
        icon: "award",
      },
      {
        title: "Office Ejar & Balady licensing",
        description:
          "Align physical office lease registration on Ejar, Salamah safety, and Balady municipal commercial permitting.",
        icon: "stamp",
      },
      {
        title: "Ministry of Tourism filing",
        description:
          "Prepare the Ministry of Tourism portal dossier, bank guarantee checklist, and digital compliance setup.",
        icon: "shield-check",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Confirm Ministry of Tourism category",
        description:
          "Match planned ticketing, package, or inbound tour services to the right Ministry of Tourism classification.",
      },
      {
        number: "02",
        title: "MISA registration & tourism CR",
        description:
          "Obtain foreign investment authorization and incorporate the Saudi company with tourism ISIC4 codes.",
      },
      {
        number: "03",
        title: "Office Ejar & Balady municipal license",
        description:
          "Secure a compliant commercial office lease on Ejar and complete Balady commercial licensing.",
      },
      {
        number: "04",
        title: "Bank guarantee & compliance dossier",
        description:
          "Prepare ZATCA registration, management credentials, and the category-applicable statutory bank guarantee.",
      },
      {
        number: "05",
        title: "Ministry of Tourism portal approval",
        description:
          "Submit the digital application through the Ministry of Tourism portal to activate your operational license.",
      },
    ],
    documentsRequired: [
      "Active MISA investment authorization and Commercial Registration bearing tourism ISIC4 codes.",
      "Attested parent-company incorporation records or founder identification documents with Arabic translations.",
      "Registered Ejar commercial office lease and active Balady municipal commercial license.",
      "ZATCA tax registration and corporate banking details for any category-applicable statutory bank guarantee.",
      "Operational profile and management qualification records required by the Ministry of Tourism portal.",
    ],
    timeAndCost: {
      timelineLabel: "Typical timeline",
      timelineNote: SECTOR_TIMELINE_NOTE,
      pricingLabel: "Advisory scope",
      pricingNote: SECTOR_FEE_NOTE,
      governmentFeesNote:
        "MISA, CR, Balady, and Ministry of Tourism statutory fees—and any category-dependent bank guarantee—are separate from advisory fees and confirmed upfront before filing.",
    },
    faqs: [
      {
        id: "trt-1",
        question: "Can foreign investors own 100% of a Saudi travel agency or tour operator?",
        answer:
          "Yes. Most travel agency and tour operator activities in Saudi Arabia permit 100% foreign ownership through MISA investment licensing.",
      },
      {
        id: "trt-2",
        question: "How do Travel Agency and Tour Operations licenses differ?",
        answer:
          "Travel Agency licenses focus on ticketing, accommodation, and third-party package retail, while Tour Operations authorize designing and executing inbound tourism programs and ground experiences—each with distinct bank guarantee tiers.",
      },
      {
        id: "trt-3",
        question: "Are a physical office and Balady license required before Ministry of Tourism approval?",
        answer:
          "Walk-in travel agencies and operating tourism offices generally require a registered Ejar commercial lease and an active Balady municipal license prior to final portal issuance.",
      },
      {
        id: "trt-4",
        question: "Do Umrah or tour-guide roles follow separate Saudi regulations?",
        answer:
          "Yes. Pilgrim Umrah/Hajj services follow dedicated Ministry of Hajj and Umrah / Nusuk licensing, and licensed individual tour guides in Saudi Arabia are generally subject to nationality and training rules.",
      },
    ],
    relatedSlugs: ["balady-license", "company-formation", "pro-services"],
  },
];
