import type { FormationLicenseDetail } from "@/types/formation-pages";

const LICENSE_FEE_NOTE =
  "Advisory scope is confirmed in writing once sector regulator rules, technical briefs, and shareholder documents are reviewed.";
const LICENSE_GOV_NOTE =
  "MISA, sector ministry (Taadeen, MODON, REGA, MEWA, TGA), environmental, municipal, and Commercial Registration statutory fees are paid separately at official receipts.";
const LICENSE_TIMELINE_NOTE =
  "Sector-regulated licenses involve technical ministry coordination alongside MISA investment licensing; a milestone schedule is mapped upfront.";

export const sectorLicensesData: readonly FormationLicenseDetail[] = [
  {
    slug: "mining-license",
    title: "Mining License",
    shortSummary:
      "Mineral reconnaissance, exploration, quarrying, and exploitation licensing coordinated across MISA and MIMR's Taadeen portal.",
    icon: "hard-hat",
    whatItIs:
      "Two-tier investment and resource licensing for geological exploration, mineral reconnaissance, building-material quarrying (Classes A, B, and C), and mineral processing under the Saudi Mining Investment Law.",
    issuingAuthority:
      "MISA & Ministry of Industry and Mineral Resources (Taadeen)",
    authoritySummary:
      "Foreign entity authorization flows through MISA, while mineral concessions, exploration licenses, and quarry permits are governed by MIMR through the Taadeen platform alongside NCEC environmental clearance.",
    whoCanApply: [
      "International mining companies bidding on mineral exploration or exploitation blocks.",
      "Industrial mineral and quarry operators supplying construction or manufacturing inputs.",
      "Geological survey and technical resource-development consortia.",
    ],
    allowedActivities: [
      "Mineral reconnaissance and geological exploration within approved blocks.",
      "Class A, B, and C mining and building-material quarrying operations.",
      "Mineral processing and value-added raw material preparation within permit terms.",
    ],
    requirements: [
      "MISA foreign investment license and Saudi CR aligned with mining/exploration ISIC codes.",
      "Concession/site permitting via MIMR's Taadeen portal (Classes A, B, or C).",
      "Technical capability credentials, work program plans, and NCEC environmental compliance.",
    ],
    documentsNeeded: [
      "Attested parent-company incorporation, audited financials, and technical mining track record.",
      "Preliminary geological exploration or quarry work program.",
      "Shareholders resolution, GM passport copy, and certified Arabic translations.",
    ],
    steps: [
      {
        number: "01",
        title: "Verify Taadeen & MISA sequence",
        description:
          "Confirm mining classification (reconnaissance, exploration, or exploitation) and entity prerequisites.",
      },
      {
        number: "02",
        title: "Corporate & technical audit",
        description:
          "Assemble attested parent records, audited financials, and technical capability briefs.",
      },
      {
        number: "03",
        title: "MISA licensing & CR",
        description:
          "Secure foreign investment registration and incorporate the Saudi entity.",
      },
      {
        number: "04",
        title: "Taadeen & NCEC follow-up",
        description:
          "Coordinate downstream Taadeen concession and environmental approvals with technical specialists.",
      },
    ],
    timeAndCost: {
      timelineLabel: "Typical timeline",
      timelineNote: LICENSE_TIMELINE_NOTE,
      pricingLabel: "Advisory scope",
      pricingNote: LICENSE_FEE_NOTE,
      governmentFeesNote: LICENSE_GOV_NOTE,
    },
    typicalTimelineNote: "Regulated by MIMR / Taadeen approvals",
    whoItSuitsShort: "Mineral exploration, quarrying & extraction operators",
    faqs: [
      {
        id: "min-1",
        question: "Does a MISA Mining License alone grant excavation rights?",
        answer:
          "No. MISA authorizes foreign corporate investment, while site-specific reconnaissance, exploration, or extraction rights require formal permits issued via MIMR's Taadeen platform.",
      },
      {
        id: "min-2",
        question: "Can mining companies in Saudi Arabia be 100% foreign-owned?",
        answer:
          "Yes—qualifying foreign investors may hold 100% ownership in Saudi mining ventures subject to regulatory approvals.",
      },
      {
        id: "min-3",
        question: "Is environmental clearance mandatory before quarry or site work?",
        answer:
          "Yes. National Center for Environmental Compliance (NCEC) screening and safety approvals apply before physical extraction begins.",
      },
    ],
    relatedSlugs: [
      "industrial-license",
      "misa-investment-license",
      "tga-license",
    ],
  },
  {
    slug: "industrial-license",
    title: "Industrial License",
    shortSummary:
      "Manufacturing and factory licensing uniting MISA investment registration, MIMR industrial permitting, MODON industrial land, and NCEC.",
    icon: "factory",
    whatItIs:
      "Combined foreign investment and industrial manufacturing licensing for establishing factories, assembly plants, and production lines in Saudi Arabia—opening access to MODON industrial cities, specialized industrial utility tariffs, and eligible customs exemptions on raw materials and machinery.",
    issuingAuthority:
      "MISA & Ministry of Industry and Mineral Resources (MODON coordination)",
    authoritySummary:
      "Coordinated across MISA (foreign investment), MIMR (industrial license & customs exemptions), MODON (industrial cities/land leases), Civil Defense, and NCEC (environmental compliance).",
    whoCanApply: [
      "Manufacturers establishing regional Saudi plants to serve GCC and export markets.",
      "Food, pharmaceutical, chemical, packaging, machinery, and building-material producers.",
      "Industrial groups qualifying for Vision 2030 local-content manufacturing initiatives.",
    ],
    allowedActivities: [
      "Light, medium, and heavy manufacturing within approved ISIC industrial codes.",
      "Assembly, fabrication, packaging, and direct sale of self-manufactured goods.",
      "Duty-exempt import of approved production machinery and raw inputs (subject to MIMR clearance).",
    ],
    requirements: [
      "Defined manufacturing process summary, production capacity, and machinery/input brief.",
      "MISA Industrial Investment License followed by Commercial Registration and MIMR Industrial License.",
      "MODON or approved industrial zone lease plus NCEC environmental & Civil Defense clearance before production.",
    ],
    documentsNeeded: [
      "Attested foreign parent incorporation records and audited annual financial statements.",
      "Industrial project summary detailing manufactured products, raw inputs, and equipment.",
      "Board resolution, GM passport, and certified Arabic translations.",
    ],
    steps: [
      {
        number: "01",
        title: "Confirm ISIC & industrial zone needs",
        description:
          "Match planned production lines to ISIC4 codes and assess MODON / ready-factory requirements.",
      },
      {
        number: "02",
        title: "MISA Industrial filing & CR",
        description:
          "Secure foreign investment licensing and register the manufacturing LLC.",
      },
      {
        number: "03",
        title: "MIMR Industrial License & MODON",
        description:
          "Obtain initial MIMR industrial permit and progress industrial facility lease allocation.",
      },
      {
        number: "04",
        title: "NCEC, Civil Defense & activation",
        description:
          "Complete environmental and safety approvals to transition into operational production.",
      },
    ],
    timeAndCost: {
      timelineLabel: "Typical timeline",
      timelineNote: LICENSE_TIMELINE_NOTE,
      pricingLabel: "Advisory scope",
      pricingNote: LICENSE_FEE_NOTE,
      governmentFeesNote: LICENSE_GOV_NOTE,
    },
    typicalTimelineNote: "Sequenced with MIMR & MODON setup",
    whoItSuitsShort: "Factories, manufacturing plants & assembly lines",
    faqs: [
      {
        id: "ind-1",
        question: "What incentives can an Industrial License provide?",
        answer:
          "Licensed industrial plants gain eligibility to lease plots/ready factories inside MODON industrial cities, access industrial utility tariffs, and apply for MIMR customs duty exemptions on approved machinery and raw materials.",
      },
      {
        id: "ind-2",
        question: "Can a Saudi factory sell the goods it manufactures without a Trading License?",
        answer:
          "Yes—licensed manufacturers are permitted to sell and distribute goods produced inside their own approved Saudi facility.",
      },
      {
        id: "ind-3",
        question: "Do we need a factory lease before applying to MISA?",
        answer:
          "Generally no—MISA Industrial registration and Commercial Registration precede finalizing MODON land or ready-factory leases.",
      },
      {
        id: "ind-4",
        question: "Are environmental permits needed for every manufacturing plant?",
        answer:
          "Yes, NCEC environmental assessment and Civil Defense safety clearances apply based on manufacturing risk class.",
      },
    ],
    relatedSlugs: [
      "mining-license",
      "agricultural-license",
      "misa-investment-license",
    ],
  },
  {
    slug: "real-estate-license",
    title: "Real Estate License",
    shortSummary:
      "MISA & REGA licensing governing real estate development, Ejar/Wafi compliance, property management, and non-Saudi property rules.",
    icon: "building",
    whatItIs:
      "Regulated investment and operational licensing for foreign real estate development, property operations, and specialized real estate services governed jointly by MISA, the Real Estate General Authority (REGA), and Saudi Non-Saudi Real Estate Ownership regulations.",
    issuingAuthority: "MISA & Real Estate General Authority (REGA)",
    authoritySummary:
      "REGA oversees brokerage, tenancy contracts (Ejar), off-plan sales/development (Wafi), and property management licensing alongside MISA's foreign development threshold and city-specific restrictions.",
    whoCanApply: [
      "International property developers executing qualifying commercial or residential developments.",
      "Real estate management, proptech, and commercial leasing consortia.",
      "Specialized investors structured to meet project-value and location rules.",
    ],
    allowedActivities: [
      "Qualifying real estate development outside restricted geographic zones.",
      "Facility management, commercial property operations, and approved REGA-regulated services.",
    ],
    requirements: [
      "Compliance with MISA Real Estate Development statutory thresholds for project value and eligible cities, confirmed against your project brief prior to filing.",
      "Strict adherence to Non-Saudi Real Estate Ownership laws (including special restrictions inside Makkah and Madinah).",
      "REGA operational licensing for regulated brokerage (Ejar), off-plan sales (Wafi), or property management.",
    ],
    documentsNeeded: [
      "Attested corporate registration and financial capacity records of the investing parent.",
      "Project feasibility brief confirming site city, development type, and ownership plan.",
      "Authorizing resolutions, GM identification, and certified Arabic translations.",
    ],
    steps: [
      {
        number: "01",
        title: "Location & REGA classification check",
        description:
          "Verify city eligibility (especially outside Makkah/Madinah restrictions) and contracting vs. development rules.",
      },
      {
        number: "02",
        title: "Dossier & attestation check",
        description:
          "Audit corporate standing, financial records, and feasibility summary.",
      },
      {
        number: "03",
        title: "MISA & CR registration",
        description:
          "Obtain foreign investment approval and complete Commercial Registration.",
      },
      {
        number: "04",
        title: "REGA / Ejar / Wafi permitting",
        description:
          "Sequence applicable REGA operational approvals prior to sales or leasing.",
      },
    ],
    timeAndCost: {
      timelineLabel: "Typical timeline",
      timelineNote: LICENSE_TIMELINE_NOTE,
      pricingLabel: "Advisory scope",
      pricingNote: LICENSE_FEE_NOTE,
      governmentFeesNote: LICENSE_GOV_NOTE,
    },
    typicalTimelineNote: "Subject to REGA & city regulations",
    whoItSuitsShort: "Real estate developers & property service firms",
    faqs: [
      {
        id: "re-1",
        question: "How is construction contracting different from a Real Estate License?",
        answer:
          "Building on contract for third-party landowners falls under Contracting (MISA Services License), whereas developing/holding or selling property as principal falls under Real Estate Development and REGA rules.",
      },
      {
        id: "re-2",
        question: "Do Makkah and Madinah have special foreign real estate restrictions?",
        answer:
          "Yes. Non-Saudi ownership and selected real estate activities inside the boundaries of Makkah and Madinah are subject to strict statutory restrictions that we check upfront.",
      },
      {
        id: "re-3",
        question: "What are Ejar and Wafi under REGA?",
        answer:
          "Ejar is the mandatory Saudi electronic tenancy platform, while Wafi regulates off-plan real estate sales and development licensing.",
      },
    ],
    relatedSlugs: [
      "services-license",
      "misa-investment-license",
      "professional-license",
    ],
  },
  {
    slug: "agricultural-license",
    title: "Agricultural License",
    shortSummary:
      "Agribusiness, controlled-environment farming, aquaculture, and livestock licensing coordinated with MISA and MEWA.",
    icon: "globe-2",
    whatItIs:
      "Foreign investment and technical agricultural licensing supporting modern farming, hydroponics, aquaculture, fisheries, poultry, and localized food-security ventures aligned with Saudi Vision 2030.",
    issuingAuthority:
      "MISA & Ministry of Environment, Water and Agriculture (MEWA)",
    authoritySummary:
      "Pairs MISA agricultural investment registration with MEWA technical evaluation covering water efficiency, land suitability, and downstream SFDA clearance for consumer food production.",
    whoCanApply: [
      "Agri-tech operators building hydroponic, vertical, or controlled-environment greenhouses.",
      "Aquaculture, fisheries, livestock, and dairy-production investors.",
      "Agronomy and localized agro-industrial processing ventures.",
    ],
    allowedActivities: [
      "Protected greenhouse, vertical farming, and water-efficient crop cultivation.",
      "Aquaculture, fisheries, livestock, and agricultural post-harvest processing.",
      "Agritech infrastructure and farm engineering support within MEWA approvals.",
    ],
    requirements: [
      "MEWA technical review confirming water-sustainability and agricultural technology alignment.",
      "Active foreign corporate credentials and financial standing.",
      "Agricultural site/lease allocation and SFDA clearance where packaged food reaches retail.",
    ],
    documentsNeeded: [
      "Attested parent-company incorporation documents and audited annual financials.",
      "Technical agricultural brief detailing crops/produce, irrigation efficiency, and site plan.",
      "Board resolution, GM passport, and certified Arabic translations.",
    ],
    steps: [
      {
        number: "01",
        title: "Agritech & MEWA code review",
        description:
          "Confirm agricultural ISIC codes and water-sustainability alignment.",
      },
      {
        number: "02",
        title: "Dossier & attestation check",
        description:
          "Compile corporate attestations and technical agricultural project brief.",
      },
      {
        number: "03",
        title: "MISA filing & MEWA review",
        description:
          "Coordinate investment licensing alongside agriculture ministry clearance.",
      },
      {
        number: "04",
        title: "CR, site & SFDA progression",
        description:
          "Complete Commercial Registration and advance to farm/facility permitting.",
      },
    ],
    timeAndCost: {
      timelineLabel: "Typical timeline",
      timelineNote: LICENSE_TIMELINE_NOTE,
      pricingLabel: "Advisory scope",
      pricingNote: LICENSE_FEE_NOTE,
      governmentFeesNote: LICENSE_GOV_NOTE,
    },
    typicalTimelineNote: "Coordinated with MEWA technical review",
    whoItSuitsShort: "Agribusiness, greenhouses, agritech & aquaculture",
    faqs: [
      {
        id: "agr-1",
        question: "Does MEWA prioritize modern water-efficient agriculture?",
        answer:
          "Yes. Controlled-environment greenhouses, hydroponics, and sustainable aquaculture align closely with MEWA water-conservation and Vision 2030 food-security standards.",
      },
      {
        id: "agr-2",
        question: "Do agro-food processing ventures also need SFDA approval?",
        answer:
          "Yes. Processing, packaging, and distributing consumer food products requires Saudi Food and Drug Authority (SFDA) registration.",
      },
      {
        id: "agr-3",
        question: "Can we verify water/land classifications before leasing farmland?",
        answer:
          "Yes—reviewing MEWA zoning and water rules upfront prevents signing unsuitable agricultural leases.",
      },
    ],
    relatedSlugs: [
      "industrial-license",
      "misa-investment-license",
      "trading-license",
    ],
  },
  {
    slug: "tga-license",
    title: "TGA License",
    shortSummary:
      "Transport General Authority (Naql) operational licensing paired with MISA registration for road freight, courier, and fleet operators.",
    icon: "truck",
    whatItIs:
      "Two-stage investment and transport-sector permitting uniting MISA foreign investment registration with operational Transport General Authority (TGA) licensing via the Naql platform—required for commercial road freight, parcel delivery, freight forwarding, and passenger transport.",
    issuingAuthority: "MISA & Transport General Authority (TGA / Naql)",
    authoritySummary:
      "Entity incorporation goes through MISA and Ministry of Commerce, while commercial vehicle operation and logistics permits are regulated strictly through TGA's Naql portal.",
    whoCanApply: [
      "Road cargo, heavy haulage, cold-chain, and cross-border freight operators.",
      "Last-mile parcel courier and e-commerce delivery fleet companies.",
      "Freight forwarders, specialized logistics operators, and corporate passenger transport firms.",
    ],
    allowedActivities: [
      "Commercial road freight transport and specialized cold-chain cargo.",
      "Postal/parcel courier delivery networks and freight brokerage (per exact TGA permit).",
      "Corporate fleet logistics and municipal-approved depot operations.",
    ],
    requirements: [
      "MISA license and Commercial Registration bearing exact transport ISIC codes.",
      "Compliance with TGA Naql operational thresholds (minimum vehicle/fleet size, vehicle age, insurance, and compliant yard/office National Address).",
      "Physical facility, Municipal Balady, and Civil Defense clearances prior to Naql permit issuance.",
    ],
    documentsNeeded: [
      "Active MISA license, Commercial Registration, and Articles of Association with exact transport codes.",
      "Saudi commercial depot/office lease agreement, National Address, and Balady/Civil Defense clearances.",
      "Parent-company corporate attestations and audited financials (at MISA stage).",
    ],
    steps: [
      {
        number: "01",
        title: "Verify TGA Naql activity criteria",
        description:
          "Check fleet minimums, capital conditions, and facility rules for your exact TGA license track.",
      },
      {
        number: "02",
        title: "MISA license & transport CR",
        description:
          "Obtain foreign investment authorization and issue CR bearing approved transport codes.",
      },
      {
        number: "03",
        title: "Depot, Balady & Civil Defense",
        description:
          "Secure compliant physical facility lease and municipal safety clearances.",
      },
      {
        number: "04",
        title: "TGA Naql operational permit",
        description:
          "Submit Naql application and enroll operating vehicles and drivers.",
      },
    ],
    timeAndCost: {
      timelineLabel: "Typical timeline",
      timelineNote: LICENSE_TIMELINE_NOTE,
      pricingLabel: "Advisory scope",
      pricingNote: LICENSE_FEE_NOTE,
      governmentFeesNote: LICENSE_GOV_NOTE,
    },
    typicalTimelineNote: "Aligned to TGA Naql depot & fleet readiness",
    whoItSuitsShort: "Freight, cargo, courier, fleet & logistics firms",
    faqs: [
      {
        id: "tga-1",
        question: "Can a logistics company run commercial trucks with just a CR?",
        answer:
          "No. A Commercial Registration alone does not authorize road transport operations—an active TGA operational license through the Naql portal is mandatory.",
      },
      {
        id: "tga-2",
        question: "Do freight brokerage and physical trucking have different TGA rules?",
        answer:
          "Yes. Freight brokerage, general cargo haulage, parcel courier delivery, and passenger transport carry distinct Naql permit criteria and fleet requirements.",
      },
      {
        id: "tga-3",
        question: "Is a physical Saudi office or depot required for a TGA license?",
        answer:
          "Yes. TGA operational permitting generally requires an inspected Saudi commercial office or transport yard with Balady and Civil Defense clearances.",
      },
    ],
    relatedSlugs: [
      "misa-investment-license",
      "services-license",
      "trading-license",
    ],
  },
];
