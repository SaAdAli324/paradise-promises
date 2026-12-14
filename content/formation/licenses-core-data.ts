import type { FormationLicenseDetail } from "@/types/formation-pages";

const LICENSE_FEE_NOTE =
  "Advisory fees are quoted in writing once license track, shareholder count, and document attestation requirements are confirmed.";
const LICENSE_GOV_NOTE =
  "Official MISA, Saudi Business Center / Ministry of Commerce, Chamber, and sector ministry portal fees are settled separately at statutory rates.";
const LICENSE_TIMELINE_NOTE =
  "Timelines depend on license category, parent-company attestations, and any secondary sector approvals; clear milestones are shared upfront.";

export const coreLicensesData: readonly FormationLicenseDetail[] = [
  {
    slug: "misa-investment-license",
    title: "MISA License",
    shortSummary:
      "The baseline Ministry of Investment (MISA) foreign investment authorization required prior to incorporating a Saudi LLC or foreign branch.",
    icon: "award",
    featured: true,
    whatItIs:
      "Issued via the Ministry of Investment of Saudi Arabia (MISA) and the Invest Saudi portal, the MISA Investment Registration / License authorizes non-Saudi companies and qualifying founders to own shares and invest in a Saudi commercial enterprise—operating as the mandatory gateway before Commercial Registration (CR).",
    issuingAuthority: "Ministry of Investment (MISA)",
    authoritySummary:
      "MISA oversees foreign direct investment under Saudi Arabia's updated Investment Framework, verifying applicant eligibility, corporate standing, and economic activity screening against MISA's Excluded Activities List.",
    whoCanApply: [
      "Foreign parent corporations establishing a wholly owned Saudi LLC subsidiary or branch office.",
      "Qualifying international founders entering approved services, industrial, trading, or startup tracks.",
      "Joint ventures combining foreign investors with Saudi corporate or individual partners.",
    ],
    allowedActivities: [
      "Open economic activities across ISIC4 codes outside MISA's Excluded Activities List.",
      "100% foreign shareholding across eligible consulting, IT, contracting, and industrial sectors.",
      "Combined or specialized investment tracks matched to Services, Trading, Industrial, Professional, or Entrepreneurial categories.",
    ],
    requirements: [
      "Activities selected must fall outside MISA's dynamic Excluded Activities List (or satisfy joint-venture conditions).",
      "Active foreign corporate parent standing (for standard corporate tracks) or qualifying incubator/VC endorsement (for Entrepreneurial tracks).",
      "Home-country attested incorporation documents and audited annual financial statements where required by the chosen category.",
      "Clean legal standing free from suspended Saudi entities.",
    ],
    documentsNeeded: [
      "Attested parent-company Certificate of Incorporation / Commercial Registration and Articles of Association.",
      "Attested latest audited financial statements of the parent company where required by the sub-track.",
      "Board/shareholders resolution authorizing Saudi establishment and appointing the General Manager.",
      "Shareholder/GM passport copies and certified Arabic translations.",
    ],
    steps: [
      {
        number: "01",
        title: "Activity & Excluded List check",
        description:
          "Map your business model to ISIC4 codes and confirm the exact MISA sub-license category.",
      },
      {
        number: "02",
        title: "Attestation & translation check",
        description:
          "Audit home-country notarization, MOFA, Saudi Embassy/Apostille stamps, and Arabic translations.",
      },
      {
        number: "03",
        title: "Invest Saudi / MISA portal filing",
        description:
          "Submit the investment application and answer any MISA reviewer clarifications.",
      },
      {
        number: "04",
        title: "License issuance & CR handoff",
        description:
          "Receive MISA investment authorization and advance immediately to Ministry of Commerce CR setup.",
      },
    ],
    timeAndCost: {
      timelineLabel: "Typical timeline",
      timelineNote: LICENSE_TIMELINE_NOTE,
      pricingLabel: "Advisory scope",
      pricingNote: LICENSE_FEE_NOTE,
      governmentFeesNote: LICENSE_GOV_NOTE,
    },
    typicalTimelineNote: "Confirmed per track & attestation readiness",
    whoItSuitsShort: "All foreign companies and investors entering Saudi Arabia",
    faqs: [
      {
        id: "misa-1",
        question: "Is a MISA license required before Ministry of Commerce Commercial Registration?",
        answer:
          "Yes. Foreign investors obtain MISA investment authorization first, which unlocks Commercial Registration (CR) via the Ministry of Commerce / Saudi Business Center.",
      },
      {
        id: "misa-2",
        question: "What is MISA's Excluded Activities List?",
        answer:
          "It is the official list of economic activities where foreign investment is restricted or requires special Cabinet/regulatory approval. Activities outside that list are open under MISA criteria.",
      },
      {
        id: "misa-3",
        question: "Do all MISA tracks require an existing foreign parent company?",
        answer:
          "Standard corporate tracks (Services, Trading, Industrial) typically rely on an active foreign parent entity, whereas the Entrepreneurial License allows qualifying startup founders backed by an approved Saudi incubator or VC.",
      },
      {
        id: "misa-4",
        question: "Must MISA registration be renewed annually?",
        answer:
          "Yes—annual MISA renewal and compliance confirmations keep your Saudi company eligible for CR validity, banking, and visa services.",
      },
    ],
    relatedSlugs: [
      "services-license",
      "trading-license",
      "entrepreneurial-license",
    ],
  },
  {
    slug: "services-license",
    title: "Services License",
    shortSummary:
      "100% foreign-owned MISA license covering IT, consulting, contracting, engineering support, logistics coordination, and B2B services.",
    icon: "briefcase",
    whatItIs:
      "The MISA Services Investment License enables foreign companies to own 100% of a Saudi LLC or branch delivering non-industrial, non-trading commercial, technical, digital, and operational services across the Kingdom.",
    issuingAuthority: "Ministry of Investment (MISA)",
    authoritySummary:
      "Administered by MISA under open service-sector categories, coordinating downstream with Ministry of Commerce and sector regulators where specific technical classifications apply.",
    whoCanApply: [
      "Software, cloud, cybersecurity, fintech-enablement, and IT consulting firms.",
      "Construction, contracting, interior fit-out, MEP, and facility maintenance groups.",
      "Management, marketing, HR consulting, hospitality, tourism, and logistics coordination providers.",
    ],
    allowedActivities: [
      "Software development, SaaS platforms, digital agencies, and enterprise IT integration.",
      "General contracting, civil works, specialized maintenance, and project management.",
      "Business consulting, hospitality operations, education support, and commercial services outside the Excluded List.",
    ],
    requirements: [
      "Active foreign corporate applicant meeting MISA Services qualification rules.",
      "Parent-company audited annual financial statements where required for the corporate track.",
      "Selected ISIC4 codes must remain within eligible service categories (resale of physical goods requires Trading licensing).",
    ],
    documentsNeeded: [
      "Attested parent-company Commercial Registration / Certificate of Incorporation and Articles of Association.",
      "Attested latest audited financial statements of the parent entity.",
      "Board resolution authorizing Saudi setup, GM passport copy, and certified Arabic translations.",
    ],
    steps: [
      {
        number: "01",
        title: "Verify service ISIC4 codes",
        description:
          "Confirm your service codes permit 100% foreign ownership and check for any secondary approvals.",
      },
      {
        number: "02",
        title: "Audit parent attestations",
        description:
          "Verify corporate registration, financial audit stamps, and Arabic translations.",
      },
      {
        number: "03",
        title: "Submit MISA Services application",
        description:
          "File application on Invest Saudi / MISA portal and monitor approval.",
      },
      {
        number: "04",
        title: "CR, ZATCA & portal activation",
        description:
          "Complete Articles of Association, Commercial Registration, and employer setup.",
      },
    ],
    timeAndCost: {
      timelineLabel: "Typical timeline",
      timelineNote: LICENSE_TIMELINE_NOTE,
      pricingLabel: "Advisory scope",
      pricingNote: LICENSE_FEE_NOTE,
      governmentFeesNote: LICENSE_GOV_NOTE,
    },
    typicalTimelineNote: "Depends on attestation readiness",
    whoItSuitsShort: "IT, consulting, contracting & B2B service firms",
    faqs: [
      {
        id: "srv-1",
        question: "Does a Services License allow 100% foreign ownership without a Saudi partner?",
        answer:
          "Yes. Qualifying IT, consulting, contracting, hospitality, and technical service activities allow 100% foreign corporate ownership.",
      },
      {
        id: "srv-2",
        question: "Can we import and resell physical goods under a Services License?",
        answer:
          "No. Wholesale/retail distribution and import for resale require a Trading License rather than a Services License.",
      },
      {
        id: "srv-3",
        question: "Does general management consulting differ from a Professional License?",
        answer:
          "Yes. Non-regulated commercial and management consulting generally sits under a Services License, whereas regulated professions (such as licensed engineering or auditing) require a standalone Professional License.",
      },
      {
        id: "srv-4",
        question: "Can contracting firms bid on Saudi tenders with a Services License?",
        answer:
          "Yes, once incorporated and enrolled across required contractor classification and local portal frameworks.",
      },
    ],
    relatedSlugs: [
      "misa-investment-license",
      "trading-license",
      "entrepreneurial-license",
    ],
  },
  {
    slug: "trading-license",
    title: "Trading License",
    shortSummary:
      "Commercial wholesale, retail, e-commerce inventory, and import/export distribution licensing for foreign businesses in Saudi Arabia.",
    icon: "package",
    whatItIs:
      "MISA's Wholesale and Retail Trade investment track allowing international brands, manufacturers, and commercial groups to import, store, distribute, wholesale, or retail physical merchandise directly inside Saudi Arabia.",
    issuingAuthority: "Ministry of Investment (MISA) & Ministry of Commerce",
    authoritySummary:
      "Evaluated under MISA commercial trading ownership criteria alongside product-level import regulators such as SFDA (food, cosmetics, medical) and SASO SABER (conformity certification).",
    whoCanApply: [
      "International retail brands and e-commerce sellers expanding directly into Saudi consumer markets.",
      "Wholesale distributors and manufacturers importing industrial or commercial inventory.",
      "Joint ventures combining foreign product supply with a Saudi commercial partner.",
    ],
    allowedActivities: [
      "Wholesale and retail sale of permitted consumer, industrial, or specialized goods.",
      "Direct import, local warehousing, distribution, and B2B/B2C e-commerce inventory fulfillment.",
      "Export and re-export of registered commercial goods within licensed ISIC codes.",
    ],
    requirements: [
      "Ownership structure check: 100% foreign-owned trading carries distinct MISA qualification thresholds (scale and multi-country presence) compared to Saudi-partnered trading structures; exact applicable criteria are verified during your initial consultation.",
      "Clear classification of merchandise for SASO SABER, SFDA, and Saudi Customs importer readiness.",
      "Attested parent-company incorporation and audited financial standing.",
    ],
    documentsNeeded: [
      "Attested parent-company registration, Articles of Association, and audited financials (plus regional/international presence proof where 100% trading applies).",
      "Saudi partner CR/ID details if structured as a foreign-Saudi joint trading LLC.",
      "Product line overview for ISIC4 and customs compliance screening.",
    ],
    steps: [
      {
        number: "01",
        title: "Evaluate 100% vs. partnered trading",
        description:
          "Confirm whether your parent group qualifies for full foreign trading or fits a partnered joint venture.",
      },
      {
        number: "02",
        title: "Screen product regulators",
        description:
          "Identify SFDA, SASO SABER, or Ministry of Commerce product registration prerequisites.",
      },
      {
        number: "03",
        title: "Submit MISA Trading application",
        description:
          "Compile attested corporate records and submit for investment approval.",
      },
      {
        number: "04",
        title: "CR, warehouse & customs onboarding",
        description:
          "Complete Commercial Registration alongside importer customs and municipal warehouse setup.",
      },
    ],
    timeAndCost: {
      timelineLabel: "Typical timeline",
      timelineNote: LICENSE_TIMELINE_NOTE,
      pricingLabel: "Advisory scope",
      pricingNote: LICENSE_FEE_NOTE,
      governmentFeesNote: LICENSE_GOV_NOTE,
    },
    typicalTimelineNote: "Varies by 100% vs. partnered trading route",
    whoItSuitsShort: "Import/export, wholesale, retail & e-commerce goods",
    faqs: [
      {
        id: "trd-1",
        question: "Why do MISA trading requirements differ from a Services License?",
        answer:
          "Wholesale and retail commercial trading carry heightened MISA qualification thresholds when wholly foreign-owned, whereas Saudi-partnered trading structures follow different capital/presence terms.",
      },
      {
        id: "trd-2",
        question: "Do imported consumer goods need SASO or SFDA approvals?",
        answer:
          "Yes. Most commercial shipments clearing Saudi Customs require SASO SABER conformity certificates, and food, cosmetics, or medical items require SFDA product registration.",
      },
      {
        id: "trd-3",
        question: "Can an e-commerce store sell physical goods in Saudi Arabia without Trading licensing?",
        answer:
          "Holding and selling physical inventory inside Saudi Arabia as a foreign-owned entity requires proper commercial trading authorization aligned with your CR.",
      },
      {
        id: "trd-4",
        question: "Can we verify eligibility before spending on attestations?",
        answer:
          "Yes—we verify your ownership plan, parent group profile, and product catalog first before you initiate home-country embassy legalization.",
      },
    ],
    relatedSlugs: [
      "misa-investment-license",
      "services-license",
      "industrial-license",
    ],
  },
  {
    slug: "entrepreneurial-license",
    title: "Entrepreneur License",
    shortSummary:
      "Startup-friendly standalone MISA license enabling innovative tech founders to incorporate without a legacy foreign parent company.",
    icon: "trending-up",
    whatItIs:
      "A dedicated MISA entry track built for innovative startups and early-stage technology founders—allowing individual foreign founders to establish a 100% owned Saudi startup without needing a mature parent company abroad, provided they hold qualifying Saudi incubator, accelerator, university, or VC backing (or registered IP).",
    issuingAuthority: "Ministry of Investment (MISA) with Approved Incubators / VCs",
    authoritySummary:
      "Requires a formal endorsement or support letter from a MISA-approved Saudi business incubator, accelerator, university program, or licensed Venture Capital firm.",
    whoCanApply: [
      "Tech startup founders launching SaaS, AI, fintech-enablement, logistics-tech, or deep-tech ventures.",
      "Individual international founders without a 1-year-old foreign corporate parent.",
      "Early-stage teams accepted into recognized Saudi startup ecosystem programs.",
    ],
    allowedActivities: [
      "Innovative software platforms, digital marketplaces, and scalable technology products.",
      "Research-driven commercial solutions approved under your incubator/VC endorsement scope.",
    ],
    requirements: [
      "Valid endorsement letter from a MISA-recognized Saudi incubator, accelerator, university, or VC (or qualifying registered patent/IP).",
      "Clear innovation pitch deck and Saudi market-entry roadmap.",
      "Note: Under MISA guidelines, Entrepreneurial registrations generally stand alone rather than mixing standard unrelated commercial groupings.",
    ],
    documentsNeeded: [
      "Official support/endorsement letter from an accredited Saudi incubator, accelerator, or VC fund.",
      "Founder passport copies, detailed pitch deck, and Saudi operational plan.",
      "Certified Arabic translations where requested by the MISA portal.",
    ],
    steps: [
      {
        number: "01",
        title: "Validate endorsement eligibility",
        description:
          "Confirm your accelerator/VC support letter meets current MISA Entrepreneur criteria.",
      },
      {
        number: "02",
        title: "Align pitch & ISIC activities",
        description:
          "Ensure technology product activities match approved entrepreneurial codes.",
      },
      {
        number: "03",
        title: "Submit MISA Entrepreneur filing",
        description:
          "Upload endorsement documentation and founder details on Invest Saudi / MISA.",
      },
      {
        number: "04",
        title: "CR, National Address & launch",
        description:
          "Issue Commercial Registration and activate ZATCA, Qiwa, and bank KYC files.",
      },
    ],
    timeAndCost: {
      timelineLabel: "Typical timeline",
      timelineNote: LICENSE_TIMELINE_NOTE,
      pricingLabel: "Advisory scope",
      pricingNote: LICENSE_FEE_NOTE,
      governmentFeesNote: LICENSE_GOV_NOTE,
    },
    typicalTimelineNote: "Subject to incubator/VC endorsement",
    whoItSuitsShort: "Tech startups & founders with incubator/VC backing",
    faqs: [
      {
        id: "ent-1",
        question: "Do I need a foreign parent company to apply for an Entrepreneur License?",
        answer:
          "No. That is the core advantage of the Entrepreneur track—it replaces the foreign parent-company requirement with an accredited Saudi incubator, accelerator, university, or VC endorsement (or qualifying IP).",
      },
      {
        id: "ent-2",
        question: "Can general trading or traditional contracting firms use the Entrepreneur route?",
        answer:
          "No. Traditional trading, contracting, or non-innovative consulting firms follow standard MISA Services or Trading tracks.",
      },
      {
        id: "ent-3",
        question: "Can Entrepreneurial activities be combined with unrelated commercial lines?",
        answer:
          "Per MISA regulations, entrepreneurial registrations generally operate as dedicated standalone licenses distinct from standard trading groupings.",
      },
      {
        id: "ent-4",
        question: "Does Paradise Promises issue incubator endorsement letters?",
        answer:
          "No—endorsements come independently from licensed Saudi incubators, accelerators, or venture funds. We help prepare and process your MISA and CR filings cleanly alongside your endorsement.",
      },
    ],
    relatedSlugs: [
      "misa-investment-license",
      "services-license",
      "professional-license",
    ],
  },
  {
    slug: "professional-license",
    title: "Professional License",
    shortSummary:
      "Standalone MISA & Ministry of Commerce licensing for regulated engineering, architectural, legal, and accounting practices.",
    icon: "badge-check",
    whatItIs:
      "A specialized professional company registration governing regulated practices—including licensed engineering consultancies, architectural design offices, legal practices, and accounting/audit firms—operating alongside Saudi professional councils.",
    issuingAuthority: "MISA, Ministry of Commerce & Relevant Professional Councils",
    authoritySummary:
      "Administered alongside Saudi professional bodies such as the Saudi Council of Engineers (SCE) or SOCPA; under MISA rules, Professional licenses generally remain standalone registrations.",
    whoCanApply: [
      "International engineering, structural, and architectural consultancies delivering Saudi projects.",
      "Accredited auditing, accounting, and legal practices structuring Saudi partnerships.",
      "Qualified specialist practitioners registering under regulated professional company rules.",
    ],
    allowedActivities: [
      "Licensed engineering design, architectural supervision, and certified technical surveying.",
      "Regulated accounting, statutory auditing, legal advisory, or accredited professional services.",
    ],
    requirements: [
      "Verified firm practice licenses and documented tenure in the home jurisdiction.",
      "Practitioner credential alignment (such as Saudi Council of Engineers recognition or local partner ratios where mandated per discipline).",
      "Standalone registration compliance—professional licenses generally cannot mix with standard trading/contracting groupings.",
    ],
    documentsNeeded: [
      "Attested home-country firm practice license, corporate registration, and financial records.",
      "Attested individual practitioner degrees, experience certificates, and Saudi council credentials where applicable.",
      "Shareholders resolution and bilingual professional company Articles of Association.",
    ],
    steps: [
      {
        number: "01",
        title: "Discipline & council check",
        description:
          "Confirm whether your profession permits 100% foreign ownership or requires Saudi practitioner participation.",
      },
      {
        number: "02",
        title: "Practitioner credential audit",
        description:
          "Verify academic degrees, home-country licenses, and SCE/council approvals.",
      },
      {
        number: "03",
        title: "MISA & regulator submission",
        description:
          "File professional investment registration alongside council requirements.",
      },
      {
        number: "04",
        title: "Professional CR issuance",
        description:
          "Execute professional Articles of Association and activate CR.",
      },
    ],
    timeAndCost: {
      timelineLabel: "Typical timeline",
      timelineNote: LICENSE_TIMELINE_NOTE,
      pricingLabel: "Advisory scope",
      pricingNote: LICENSE_FEE_NOTE,
      governmentFeesNote: LICENSE_GOV_NOTE,
    },
    typicalTimelineNote: "Depends on professional council sign-off",
    whoItSuitsShort: "Licensed engineering, design & regulated professions",
    faqs: [
      {
        id: "prof-1",
        question: "What is the difference between a Services License and a Professional License?",
        answer:
          "Non-regulated business or IT consulting fits under a Services License, whereas regulated professions (engineering, architecture, law, statutory audit) require a dedicated Professional License and council alignment.",
      },
      {
        id: "prof-2",
        question: "Can a Professional License include construction contracting or trading?",
        answer:
          "Generally no—per MISA rules, professional company licenses remain standalone registrations dedicated to regulated professional practice.",
      },
      {
        id: "prof-3",
        question: "Do engineering practitioners need Saudi Council of Engineers (SCE) recognition?",
        answer:
          "Yes, engineering consultancies and their designated practitioners must align with SCE accreditation rules.",
      },
      {
        id: "prof-4",
        question: "Can foreign engineering firms hold 100% ownership?",
        answer:
          "Qualifying established international engineering firms can obtain 100% foreign ownership under specific MISA tenure criteria; other professions depend on current regulations.",
      },
    ],
    relatedSlugs: [
      "misa-investment-license",
      "services-license",
      "real-estate-license",
    ],
  },
];
