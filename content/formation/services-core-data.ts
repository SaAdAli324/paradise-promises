import type { FormationServiceDetail } from "@/types/formation-pages";

const DEFAULT_FEE_NOTE =
  "Advisory fees are confirmed in writing after reviewing your business activity codes, shareholder structure, and document attestation volume.";
const DEFAULT_GOV_NOTE =
  "Saudi government and portal charges (MISA, Ministry of Commerce / Saudi Business Center, Chamber of Commerce, notarization, and embassy or Apostille attestations) are paid separately at official receipts.";
const DEFAULT_TIMELINE_NOTE =
  "Indicative milestones depend on license track, home-country document attestations, and authority review queues; a clear schedule is confirmed before filing.";

export const coreServicesData: readonly FormationServiceDetail[] = [
  {
    slug: "company-formation",
    title: "Company Formation",
    shortSummary:
      "Dual-step MISA foreign investment licensing and Commercial Registration via the Saudi Business Center, followed by portal activation.",
    icon: "building-2",
    featured: true,
    whatItIs:
      "End-to-end coordination of your Saudi Arabian incorporation under the Kingdom's Investment Framework—moving sequentially from MISA Excluded Activities screening and investment licensing to Articles of Association, Commercial Registration (CR), and core government portal setup.",
    whoNeedsIt: [
      "Foreign parent companies establishing a wholly owned Saudi subsidiary LLC or registered foreign branch.",
      "Pakistani and international founders expanding into Saudi contracting, IT, consulting, trading, or industrial sectors.",
      "Joint ventures combining foreign and Saudi partners under clearly defined shareholding and voting rights.",
      "Operating groups needing an orderly, single-coordinator setup rather than piecing together separate portal filings.",
    ],
    whatsIncluded: [
      {
        title: "Structure & Excluded Activities check",
        description:
          "Compare LLC vs. foreign branch exposure and verify planned activities against MISA's Excluded Activities List.",
        icon: "compass",
      },
      {
        title: "MISA investment application",
        description:
          "Prepare and submit the investment registration file through Invest Saudi / MISA e-services and handle reviewer queries.",
        icon: "award",
      },
      {
        title: "CR & Articles of Association",
        description:
          "Reserve trade name, draft bilingual Articles of Association, complete notarization, and issue Commercial Registration via Saudi Business Center.",
        icon: "file-check",
      },
      {
        title: "Backend portal activation",
        description:
          "Activate National Address (SPL), Chamber of Commerce, ZATCA tax onboarding, GOSI, and Qiwa employer accounts.",
        icon: "shield-check",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Consultation & structure selection",
        description:
          "Confirm LLC vs. branch structure, eligible MISA track, and exact ISIC4 activity codes before commissioning translations.",
      },
      {
        number: "02",
        title: "Document audit & legalization",
        description:
          "Verify parent-company certificates, audited financials, board resolutions, and home-country Embassy or Apostille attestations.",
      },
      {
        number: "03",
        title: "MISA investment licensing",
        description:
          "Submit foreign investment application and obtain MISA authorization prior to Ministry of Commerce registration.",
      },
      {
        number: "04",
        title: "Commercial Registration (CR)",
        description:
          "Reserve the company name, authenticate Articles of Association, and receive the legal Commercial Registration certificate.",
      },
      {
        number: "05",
        title: "Core portal handover",
        description:
          "Complete Chamber membership, ZATCA tax activation, SPL National Address, and employer portal setup ready for banking and visas.",
      },
    ],
    documentsRequired: [
      "Valid passport copies for all individual shareholders and the appointed General Manager.",
      "Home-country attested parent-company Certificate of Incorporation / Commercial Registration and Memorandum of Association (for corporate shareholders).",
      "Attested latest audited annual financial statements of the parent entity where required by the chosen MISA category.",
      "Board or shareholders resolution authorizing Saudi establishment, share structure, and General Manager authority.",
      "Certified Arabic translations executed prior to Saudi portal upload.",
    ],
    timeAndCost: {
      timelineLabel: "Typical timeline",
      timelineNote: DEFAULT_TIMELINE_NOTE,
      pricingLabel: "Advisory scope",
      pricingNote: DEFAULT_FEE_NOTE,
      governmentFeesNote: DEFAULT_GOV_NOTE,
    },
    faqs: [
      {
        id: "cf-1",
        question: "Can foreigners own 100% of a Saudi company?",
        answer:
          "Yes. Across most qualifying IT, consulting, contracting, industrial, and commercial categories, Saudi investment rules allow 100% foreign ownership—subject to checking MISA's Excluded Activities List.",
      },
      {
        id: "cf-2",
        question: "Why must MISA approval come before Commercial Registration?",
        answer:
          "Saudi incorporation follows a strict linear sequence: non-Saudi shareholders must hold an active MISA investment authorization before the Ministry of Commerce / Saudi Business Center can issue a Commercial Registration.",
      },
      {
        id: "cf-3",
        question: "Can we initiate company formation remotely from Pakistan or abroad?",
        answer:
          "Yes. Activity screening, document verification, MISA submission, and initial registration milestones can be coordinated remotely once documents are properly attested. Selected downstream steps (such as bank biometrics or residency medicals) require local attendance or authorized representation.",
      },
      {
        id: "cf-4",
        question: "What is the attestation chain for foreign parent documents?",
        answer:
          "Documents issued outside Saudi Arabia generally pass through local notarization, the home Ministry of Foreign Affairs, and the Saudi Embassy/Consulate (or Apostille where officially applicable), followed by Saudi MOFA authentication and certified Arabic translation.",
      },
    ],
    relatedSlugs: ["llc-formation", "business-setup", "pro-services"],
  },
  {
    slug: "llc-formation",
    title: "LLC Formation",
    shortSummary:
      "Separate legal entity incorporation under Saudi Companies Law with limited liability, tailored AoA powers, and clear shareholder governance.",
    icon: "landmark",
    whatItIs:
      "Formation of a Saudi Limited Liability Company (LLC / WLL)—the most common vehicle for international groups entering Saudi Arabia because it creates a distinct local legal entity that limits shareholder liability to share capital rather than exposing parent-company balance sheets.",
    whoNeedsIt: [
      "Foreign parent groups seeking to ring-fence Saudi commercial liabilities inside a dedicated subsidiary.",
      "Single corporate or qualifying individual owners establishing a single-shareholder Saudi LLC.",
      "Multi-shareholder founders needing explicit dividend, voting, and exit terms in Articles of Association.",
      "Businesses planning future local partnerships, equity investment, or multi-activity expansion.",
    ],
    whatsIncluded: [
      {
        title: "LLC vs. Branch comparison",
        description:
          "Confirm whether limited liability protection and broader commercial flexibility suit you better than a branch office.",
        icon: "scale",
      },
      {
        title: "Bilingual AoA drafting",
        description:
          "Structure Articles of Association clauses covering capital, management authority, banking, and share transfers.",
        icon: "file-check",
      },
      {
        title: "Notarization & CR issuance",
        description:
          "Coordinate Saudi Business Center name reservation, digital/notary AoA authentication, and CR registration.",
        icon: "stamp",
      },
      {
        title: "General Manager mandate setup",
        description:
          "Align General Manager signing powers inside the AoA with bank KYC and government portal expectations.",
        icon: "key-round",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Shareholding & GM structure",
        description:
          "Confirm shareholder percentages, capital structure, and exact signing limits for the General Manager.",
      },
      {
        number: "02",
        title: "MISA license & name reservation",
        description:
          "Obtain foreign investment authorization and reserve a compliant Arabic/English commercial name.",
      },
      {
        number: "03",
        title: "AoA execution & CR issuance",
        description:
          "Authenticate Articles of Association through the Ministry of Commerce portal and issue the CR.",
      },
      {
        number: "04",
        title: "Chamber & statutory handover",
        description:
          "Activate Chamber of Commerce membership and deliver certified entity extracts for tax and banking setup.",
      },
    ],
    documentsRequired: [
      "Attested parent-company incorporation records and financial statements (for foreign corporate shareholders).",
      "Passports and identification records for individual shareholders and the appointed General Manager.",
      "Active MISA investment license reference prior to Ministry of Commerce filing.",
      "Attested Power of Attorney if incorporation documents are signed via an authorized representative.",
    ],
    timeAndCost: {
      timelineLabel: "Typical timeline",
      timelineNote: DEFAULT_TIMELINE_NOTE,
      pricingLabel: "Advisory scope",
      pricingNote: DEFAULT_FEE_NOTE,
      governmentFeesNote: DEFAULT_GOV_NOTE,
    },
    faqs: [
      {
        id: "llc-1",
        question: "How does an LLC differ from a Saudi Foreign Branch?",
        answer:
          "An LLC is an independent legal person whose liability is generally limited to its share capital, whereas a branch is a direct legal extension of the foreign parent company carrying unlimited parent liability and usually restricted to the parent's core scope.",
      },
      {
        id: "llc-2",
        question: "Can an LLC in Saudi Arabia have a single foreign shareholder?",
        answer:
          "Yes. Saudi Companies Law permits single-shareholder Limited Liability Companies, subject to applicable MISA investment track eligibility.",
      },
      {
        id: "llc-3",
        question: "How is a foreign-owned LLC taxed in Saudi Arabia?",
        answer:
          "Shares held by non-GCC foreign investors are generally subject to 20% Corporate Income Tax on Saudi-sourced net profits (and annual audited financial reporting via Qawaem), whereas Saudi/GCC-owned shares follow Zakat rules.",
      },
      {
        id: "llc-4",
        question: "Can Articles of Association clauses be updated after incorporation?",
        answer:
          "Yes. Capital adjustments, share transfers, activity additions, or General Manager changes are executed via formal shareholders resolutions and Ministry of Commerce amendments.",
      },
    ],
    relatedSlugs: [
      "company-formation",
      "registration-of-business-activities",
      "corporate-services",
    ],
  },
  {
    slug: "registration-of-business-activities",
    title: "Registration of Business Activities",
    shortSummary:
      "ISIC4 economic code alignment, Excluded Activities List screening, and CR activity updates preventing bank and tender mismatches.",
    icon: "compass",
    whatItIs:
      "Technical mapping of your commercial revenue streams to official Saudi ISIC4 classification codes so your MISA license, Commercial Registration, ZATCA tax profile, and municipal permits align accurately with client contracts.",
    whoNeedsIt: [
      "New investors confirming whether proposed services or products sit on MISA's Excluded Activities List.",
      "Multi-service groups combining digital, consulting, contracting, or trading scopes under one strategy.",
      "Existing Saudi entities expanding into new commercial lines via CR activity amendments.",
      "Bidders preparing for corporate or government tenders where CR activity wording is audited.",
    ],
    whatsIncluded: [
      {
        title: "ISIC4 activity matching",
        description:
          "Shortlist exact Saudi Business Center / Ministry of Commerce economic activity codes matching real operations.",
        icon: "compass",
      },
      {
        title: "Excluded list & regulator check",
        description:
          "Screen activities for foreign ownership conditions and secondary approvals (TGA, REGA, SFDA, MIMR, MEWA).",
        icon: "shield-check",
      },
      {
        title: "MISA & CR synchronization",
        description:
          "Ensure activity descriptions remain identical across MISA investment authorization and Ministry of Commerce CR.",
        icon: "file-check",
      },
      {
        title: "Activity amendment filings",
        description:
          "Add, replace, or remove registered activities cleanly for already-incorporated Saudi companies.",
        icon: "send",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Revenue & contract intake",
        description:
          "Review the exact services, goods, or contracting work you plan to invoice in Saudi Arabia.",
      },
      {
        number: "02",
        title: "ISIC4 & regulator screening",
        description:
          "Verify 100% foreign ownership eligibility and identify any special sector permits required.",
      },
      {
        number: "03",
        title: "File codes across MISA & MoC",
        description:
          "Submit aligned activity selections for initial incorporation or CR modification.",
      },
      {
        number: "04",
        title: "Confirm downstream alignment",
        description:
          "Verify updated CR extracts for banking KYC, municipal permits, and tender submissions.",
      },
    ],
    documentsRequired: [
      "Plain-language list of planned products, technical services, and client types in Saudi Arabia.",
      "Existing MISA investment license and Commercial Registration extract (for activity amendments).",
      "Shareholders resolution approving activity additions or scope changes (for active companies).",
    ],
    timeAndCost: {
      timelineLabel: "Typical timeline",
      timelineNote: DEFAULT_TIMELINE_NOTE,
      pricingLabel: "Advisory scope",
      pricingNote: DEFAULT_FEE_NOTE,
      governmentFeesNote: DEFAULT_GOV_NOTE,
    },
    faqs: [
      {
        id: "rba-1",
        question: "Why do exact ISIC4 activity codes matter after incorporation?",
        answer:
          "Saudi banks during KYC, ZATCA during invoicing audits, municipal inspectors, and enterprise procurement teams verify that your signed contracts match the activity codes printed on your CR.",
      },
      {
        id: "rba-2",
        question: "Can one company mix services, trading, and industrial codes?",
        answer:
          "Certain combinations are possible subject to MISA track thresholds, while specialized tracks such as Professional or Entrepreneurial registrations generally remain standalone.",
      },
      {
        id: "rba-3",
        question: "What is MISA's Excluded Activities List?",
        answer:
          "MISA maintains a dynamic list of restricted economic activities reserved for Saudi participation or special conditions; checking this list upfront prevents submitting an ineligible application.",
      },
      {
        id: "rba-4",
        question: "Can we update registered activities after our company is active?",
        answer:
          "Yes—via a MISA investment update (where foreign shareholding applies) followed by a Commercial Registration amendment.",
      },
    ],
    relatedSlugs: ["company-formation", "llc-formation", "compliance-services"],
  },
  {
    slug: "business-setup",
    title: "Business Setup",
    shortSummary:
      "Post-CR operational activation uniting National Address, Chamber membership, ZATCA tax/VAT, Qiwa, GOSI, Mudad, and bank readiness.",
    icon: "briefcase",
    whatItIs:
      "Structured post-incorporation activation taking your newly issued Commercial Registration through the dependent Saudi portal sequence so the business can legally invoice, lease premises, onboard employees, and enter banking KYC.",
    whoNeedsIt: [
      "Newly registered LLCs and branches moving from legal CR issuance to live operations.",
      "Remote international teams unsure of the dependency order across Saudi government platforms.",
      "Founders preparing National Address, office lease compliance, tax activation, and first hires.",
      "Companies resolving stalled portal onboarding left incomplete after initial incorporation.",
    ],
    whatsIncluded: [
      {
        title: "SPL National Address & Chamber",
        description:
          "Activate verified corporate National Address and Chamber of Commerce attestation capability.",
        icon: "building",
      },
      {
        title: "ZATCA tax & Fatoora onboarding",
        description:
          "Confirm ZATCA tax/zakat profile activation, VAT threshold review, and e-invoicing readiness.",
        icon: "receipt",
      },
      {
        title: "Qiwa, GOSI & Mudad files",
        description:
          "Activate mandatory employer labor, social insurance, and Wage Protection System accounts.",
        icon: "users",
      },
      {
        title: "Launch credentials & calendar",
        description:
          "Deliver an organized dossier of active portal profiles, bank KYC pack, and renewal dates.",
        icon: "folder-check",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Post-CR dependency audit",
        description:
          "Inspect issued CR, AoA, and MISA files to verify which backend accounts auto-triggered vs. need activation.",
      },
      {
        number: "02",
        title: "Address & Chamber activation",
        description:
          "Complete Saudi Post National Address registration and activate Chamber of Commerce access.",
      },
      {
        number: "03",
        title: "Tax & labor portal onboarding",
        description:
          "Activate ZATCA, GOSI, Qiwa, and Mudad accounts in sequence.",
      },
      {
        number: "04",
        title: "Banking & operational handoff",
        description:
          "Compile corporate KYC pack and transfer portal access alongside a compliance calendar.",
      },
    ],
    documentsRequired: [
      "Issued MISA investment license, Commercial Registration, and Articles of Association.",
      "General Manager passport, visa / Iqama details, and Absher readiness where applicable.",
      "Signed commercial office lease or verified location details for National Address registration.",
    ],
    timeAndCost: {
      timelineLabel: "Typical timeline",
      timelineNote: DEFAULT_TIMELINE_NOTE,
      pricingLabel: "Advisory scope",
      pricingNote: DEFAULT_FEE_NOTE,
      governmentFeesNote: DEFAULT_GOV_NOTE,
    },
    faqs: [
      {
        id: "bs-1",
        question: "Doesn't Saudi Business Center auto-create ZATCA and GOSI files with CR?",
        answer:
          "Preliminary files often auto-register at CR issuance, but founders must still actively complete National Address, ZATCA tax/VAT configuration, Qiwa activation, and Mudad setup before hiring or invoicing.",
      },
      {
        id: "bs-2",
        question: "When must a new company register with ZATCA for Corporate Tax and VAT?",
        answer:
          "Tax/zakat registration with ZATCA starts immediately upon CR issuance. Mandatory VAT registration applies once annual taxable supplies exceed SAR 375,000 (voluntary registration starts at SAR 187,500).",
      },
      {
        id: "bs-3",
        question: "Can we hire staff before activating Qiwa, GOSI, and Mudad?",
        answer:
          "No. Employment contracts must be issued through Qiwa, employees enrolled on GOSI, and monthly salaries processed through Mudad's Wage Protection System.",
      },
      {
        id: "bs-4",
        question: "Is Business Setup included in your launch packages?",
        answer:
          "Yes—our Complete Business Launch Package combines incorporation with post-CR portal activation and bank KYC preparation.",
      },
    ],
    relatedSlugs: [
      "company-formation",
      "bank-account-opening",
      "pro-services",
    ],
  },
  {
    slug: "pro-services",
    title: "PRO Services",
    shortSummary:
      "Saudi government relations covering investor/GM visas, Iqama processing, Qiwa, Muqeem, Absher Business, and ministry attestations.",
    icon: "id-card",
    whatItIs:
      "Dedicated Public Relations Officer (PRO) execution across Saudi Arabia's electronic government portals—coordinating residency visas, work permits, Qiwa and Muqeem transactions, and official attestations without administrative bottlenecks.",
    whoNeedsIt: [
      "Foreign General Managers and investors completing fast-track residency visas and Iqama issuance.",
      "Operating subsidiaries securing visa blocks, onboarding international hires, and renewing work permits.",
      "Companies managing dependent visas, exit/re-entry permits, and Iqama renewals via Muqeem.",
      "Founders without an internal Saudi government-relations officer who want predictable portal follow-up.",
    ],
    whatsIncluded: [
      {
        title: "Investor & GM residency visas",
        description:
          "Coordinate priority GM/investor visa requests, medical checks, and initial Iqama issuance.",
        icon: "id-card",
      },
      {
        title: "Qiwa & Muqeem administration",
        description:
          "Manage visa quota requests, work permit renewals, employee transfers, and exit/re-entry permits.",
        icon: "shield-check",
      },
      {
        title: "MOFA & Chamber attestations",
        description:
          "Coordinate local Saudi Ministry of Foreign Affairs certifications and Chamber document authentications.",
        icon: "stamp",
      },
      {
        title: "Portal deadline monitoring",
        description:
          "Track MISA, CR, municipal Balady, and residency expiration dates before penalties accrue.",
        icon: "folder-check",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Eligibility & quota review",
        description:
          "Check active entity standing, Nitaqat Saudization band, and portal authorizations.",
      },
      {
        number: "02",
        title: "Pre-submission file check",
        description:
          "Verify passports, attested degrees/qualifications (for Qiwa professional verification), and medical readiness.",
      },
      {
        number: "03",
        title: "Portal submission & follow-up",
        description:
          "Process applications through Qiwa, Muqeem, Absher Business, and MOFA workflows.",
      },
      {
        number: "04",
        title: "Issuance & compliance log",
        description:
          "Confirm approved visas/Iqamas and update renewal dates in company compliance trackers.",
      },
    ],
    documentsRequired: [
      "Active Commercial Registration, MISA license, and National Address details.",
      "Applicant passport copies, photos, and attested professional/academic certificates where required.",
      "Portal delegation or Absher authorization where work is executed by our PRO coordinator.",
    ],
    timeAndCost: {
      timelineLabel: "Typical timeline",
      timelineNote: DEFAULT_TIMELINE_NOTE,
      pricingLabel: "Advisory scope",
      pricingNote: DEFAULT_FEE_NOTE,
      governmentFeesNote: DEFAULT_GOV_NOTE,
    },
    faqs: [
      {
        id: "pro-1",
        question: "Do General Manager / investor visas receive priority processing?",
        answer:
          "Once MISA licensing and active company labor portals are ready, General Manager residency visas follow a dedicated track so leadership can complete Iqama and banking biometrics promptly.",
      },
      {
        id: "pro-2",
        question: "Can employees transfer sponsorship locally from inside Saudi Arabia?",
        answer:
          "Yes, qualifying local employee transfers can be processed digitally through Qiwa subject to Nitaqat standing and notice-period rules.",
      },
      {
        id: "pro-3",
        question: "Are academic degrees required to be attested for skilled work visas?",
        answer:
          "Yes. Regulated engineering, technical, and managerial visa professions generally require attested degree credentials and Qiwa professional verification.",
      },
      {
        id: "pro-4",
        question: "Do you offer both per-transaction PRO and monthly retainers?",
        answer:
          "Yes—you can engage single-milestone PRO coordination or a recurring monthly retainer matched to your headcount.",
      },
    ],
    relatedSlugs: ["hr-services", "business-setup", "compliance-services"],
  },
  {
    slug: "hr-services",
    title: "HR Services",
    shortSummary:
      "Saudi Labor Law compliance across Qiwa bilingual contracts, GOSI social insurance enrollment, Nitaqat Saudization planning, and onboarding.",
    icon: "users",
    whatItIs:
      "Structured HR setup and ongoing workforce administration built around Saudi Ministry of Human Resources and Social Development (MHRSD) regulations—keeping employment contracts, social insurance, and Saudization ratios aligned from hire one.",
    whoNeedsIt: [
      "New subsidiaries preparing compliant employment templates for Saudi and expatriate hires.",
      "International HR leaders adapting corporate contracts to mandatory Saudi Labor Law clauses.",
      "Growing employers planning Nitaqat Saudization quotas ahead of requesting foreign work visas.",
      "Teams needing clean onboarding, leave tracking, and end-of-service documentation.",
    ],
    whatsIncluded: [
      {
        title: "Qiwa digital employment contracts",
        description:
          "Prepare and authenticate compliant bilingual Saudi labor contracts via Qiwa.",
        icon: "file-check",
      },
      {
        title: "GOSI registration & updates",
        description:
          "Enroll Saudi and expatriate staff on GOSI and reconcile monthly wage/allowance changes.",
        icon: "users",
      },
      {
        title: "Nitaqat quota monitoring",
        description:
          "Track Saudization percentage bands before submitting new hiring or visa block requests.",
        icon: "trending-up",
      },
      {
        title: "Employee lifecycle records",
        description:
          "Maintain compliant onboarding checklists, probation tracking, and statutory offboarding files.",
        icon: "folder-check",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Workforce & Nitaqat audit",
        description:
          "Check Qiwa/GOSI portal readiness and sector Saudization requirements for your headcount plan.",
      },
      {
        number: "02",
        title: "Contract & policy alignment",
        description:
          "Structure role terms, probation, allowances, and notice periods into Qiwa-ready contracts.",
      },
      {
        number: "03",
        title: "GOSI enrollment & verification",
        description:
          "Register employees on GOSI immediately upon start date and verify contract acceptance.",
      },
      {
        number: "04",
        title: "Ongoing HR administration",
        description:
          "Support contract renewals, salary revisions, and end-of-service calculations.",
      },
    ],
    documentsRequired: [
      "Company CR, active Qiwa account, and GOSI employer registration.",
      "Employee passport/Iqama, job title, salary and allowance breakdown, and joining date.",
      "Authorized signatory approval for Qiwa digital contract execution.",
    ],
    timeAndCost: {
      timelineLabel: "Typical timeline",
      timelineNote: DEFAULT_TIMELINE_NOTE,
      pricingLabel: "Advisory scope",
      pricingNote: DEFAULT_FEE_NOTE,
      governmentFeesNote: DEFAULT_GOV_NOTE,
    },
    faqs: [
      {
        id: "hr-1",
        question: "Must every employment contract in Saudi Arabia be registered on Qiwa?",
        answer:
          "Yes. Saudi Labor Law regulations require employment contracts to be documented and authenticated digitally through the Qiwa portal.",
      },
      {
        id: "hr-2",
        question: "How does Nitaqat (Saudization) affect foreign visa approvals?",
        answer:
          "Your Nitaqat classification band determines eligibility to issue new work visas, renew permits, and transfer expatriate employees; monitoring ratios early avoids hiring freezes.",
      },
      {
        id: "hr-3",
        question: "Are GOSI wage declarations linked to payroll?",
        answer:
          "Yes. Registered Qiwa contract salaries, GOSI insured wages, and Mudad WPS salary transfers are cross-checked electronically.",
      },
      {
        id: "hr-4",
        question: "Can HR Services be combined with monthly WPS Payroll Assistance?",
        answer:
          "Yes—most operating clients pair HR administration with monthly Payroll Assistance so contracts, GOSI, and Mudad stay synchronized.",
      },
    ],
    relatedSlugs: ["payroll-assistance", "pro-services", "compliance-services"],
  },
];
