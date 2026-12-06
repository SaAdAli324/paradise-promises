import type { FormationServiceDetail } from "@/types/formation-pages";

const DEFAULT_FEE_NOTE =
  "Advisory fees are confirmed in writing once entity complexity, monthly transaction volume, and portal scope are reviewed.";
const DEFAULT_GOV_NOTE =
  "Bank charges, statutory government portal fees, SOCPA external audit fees, and tax levies are paid separately at official rates.";
const DEFAULT_TIMELINE_NOTE =
  "Timelines depend on bank compliance KYC reviews, authority queues, and readiness of signatory residency documents.";

export const operationsServicesData: readonly FormationServiceDetail[] = [
  {
    slug: "bank-account-opening",
    title: "Bank Account Opening",
    shortSummary:
      "Pre-application KYC pack preparation, AoA banking clause checks, UBO charts, and coordination with Saudi corporate banks.",
    icon: "landmark",
    whatItIs:
      "Structured banking-readiness support preparing your newly formed Saudi company and authorized signatories for corporate bank KYC interviews—minimizing documentation rejections that frequently delay SAR/IBAN activation.",
    whoNeedsIt: [
      "New foreign-owned LLCs and branches opening their primary Saudi corporate operating account.",
      "International parent groups compiling Ultimate Beneficial Owner (UBO) charts and source-of-funds briefs.",
      "Founders aligning resident General Manager Iqama and Absher prerequisites with bank compliance rules.",
      "Existing companies adding or replacing authorized banking signatories after GM transitions.",
    ],
    whatsIncluded: [
      {
        title: "Comprehensive KYC dossier",
        description:
          "Compile CR, MISA license, AoA, ZATCA certificate, National Address, and UBO ownership trees.",
        icon: "folder-check",
      },
      {
        title: "AoA & resolution verification",
        description:
          "Check banking authority clauses and prepare notarized resolutions meeting bank compliance wording.",
        icon: "file-check",
      },
      {
        title: "Bank alignment & interview prep",
        description:
          "Coordinate bank introductions and brief founders on typical compliance and business-plan questions.",
        icon: "landmark",
      },
      {
        title: "Compliance follow-up",
        description:
          "Assist with responses to supplemental bank KYC queries through IBAN issuance.",
        icon: "send",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Verify statutory prerequisites",
        description:
          "Confirm active CR, MISA license, SPL National Address, ZATCA certificate, and GM Iqama/Absher status.",
      },
      {
        number: "02",
        title: "Build UBO & corporate KYC file",
        description:
          "Organize ownership structure charts, sample commercial contracts/invoices, and signatory resolutions.",
      },
      {
        number: "03",
        title: "Bank submission & biometric check",
        description:
          "Submit application and schedule signatory attendance for bank verification.",
      },
      {
        number: "04",
        title: "Account activation",
        description:
          "Confirm SAR IBAN activation and corporate portal access (final approval rests independently with the bank).",
      },
    ],
    documentsRequired: [
      "Active Commercial Registration, Articles of Association, Chamber certificate, and MISA license.",
      "ZATCA tax registration certificate and verified SPL National Address proof.",
      "General Manager / authorized signatory passport, active Saudi Iqama, and Absher verification.",
      "Ultimate Beneficial Owner (UBO) declarations, group ownership chart, and brief business profile.",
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
        id: "bank-1",
        question: "Can any consultant guarantee corporate bank account approval?",
        answer:
          "No. Saudi commercial banks operate under strict SAMA AML/KYC regulations and make independent approval decisions. Thorough file preparation removes preventable document rejections.",
      },
      {
        id: "bank-2",
        question: "Does the General Manager need a Saudi Iqama before opening a bank account?",
        answer:
          "Most major Saudi commercial banks require the local authorized signatory to hold an active Saudi Iqama, Absher account, and local mobile number for biometric and signature verification.",
      },
      {
        id: "bank-3",
        question: "Why should bank readiness start during AoA drafting?",
        answer:
          "If Articles of Association omit explicit authority to open accounts, operate treasury portals, or appoint signatories, banks often ask for an AoA amendment before onboarding.",
      },
      {
        id: "bank-4",
        question: "Is a corporate account needed to run Mudad WPS payroll?",
        answer:
          "Yes. Paying employees under the Saudi Wage Protection System (WPS) requires a local Saudi corporate bank IBAN.",
      },
    ],
    relatedSlugs: [
      "business-setup",
      "company-formation",
      "interim-general-manager",
    ],
  },
  {
    slug: "accountancy-and-bookkeeping",
    title: "Accountancy and Bookkeeping",
    shortSummary:
      "Monthly bookkeeping, ZATCA VAT and 20% corporate tax readiness, Fatoora alignment, and SOCPA audit coordination.",
    icon: "calculator",
    whatItIs:
      "Structured financial accounting built for Saudi-registered foreign subsidiaries and branches—maintaining clean monthly ledgers, ZATCA VAT filings, e-invoicing data discipline, and annual financial statement packs for SOCPA-licensed external auditors.",
    whoNeedsIt: [
      "Foreign-owned LLCs and branches subject to 20% Saudi Corporate Income Tax and annual audited financials.",
      "VAT-registered firms (exceeding SAR 375,000 mandatory or SAR 187,500 voluntary thresholds) filing returns on ZATCA.",
      "Founders needing monthly profit-and-loss, cash-flow, and parent-consolidation visibility.",
      "Companies preparing year-end schedules for Qawaem financial statement uploads.",
    ],
    whatsIncluded: [
      {
        title: "Monthly general ledger care",
        description:
          "Bank reconciliations, accounts payable/receivable, expense categorization, and payroll journals.",
        icon: "calculator",
      },
      {
        title: "VAT & Fatoora compliance check",
        description:
          "Prepare ZATCA VAT return schedules and check sales invoice fields against e-invoicing rules.",
        icon: "receipt",
      },
      {
        title: "Tax & management packs",
        description:
          "Track deductible expenses, withholding tax flags on cross-border payments, and monthly reporting.",
        icon: "trending-up",
      },
      {
        title: "Qawaem & SOCPA audit support",
        description:
          "Organize year-end trial balances and supporting schedules for licensed external audit sign-off.",
        icon: "file-check",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Chart of accounts setup",
        description:
          "Align ledger structure with your CR activities, VAT classification, and parent reporting.",
      },
      {
        number: "02",
        title: "Monthly voucher & bank sync",
        description:
          "Process sales invoices, supplier bills, payroll sheets, and bank statements monthly.",
      },
      {
        number: "03",
        title: "VAT & withholding tax cycles",
        description:
          "Reconcile tax ledgers ahead of ZATCA filing deadlines to prevent late-filing penalties.",
      },
      {
        number: "04",
        title: "Year-end audit & Qawaem prep",
        description:
          "Deliver clean audit-ready schedules for annual Corporate Income Tax and Qawaem submissions.",
      },
    ],
    documentsRequired: [
      "Monthly corporate bank statements, Fatoora sales invoices, and vendor tax invoices.",
      "ZATCA portal credentials and historical tax/VAT filings (for operating entities).",
      "Monthly payroll registers, commercial leases, and cross-border service contracts.",
    ],
    timeAndCost: {
      timelineLabel: "Reporting cadence",
      timelineNote:
        "Monthly closing dates and ZATCA monthly or quarterly VAT schedules are set at onboarding.",
      pricingLabel: "Advisory scope",
      pricingNote: DEFAULT_FEE_NOTE,
      governmentFeesNote: DEFAULT_GOV_NOTE,
    },
    faqs: [
      {
        id: "acc-1",
        question: "What are the ZATCA VAT registration thresholds in Saudi Arabia?",
        answer:
          "VAT registration is mandatory once annual taxable supplies exceed SAR 375,000, while businesses exceeding SAR 187,500 may register voluntarily under current ZATCA rules.",
      },
      {
        id: "acc-2",
        question: "Do foreign-owned LLCs pay Zakat or Corporate Income Tax?",
        answer:
          "Profit shares belonging to non-GCC foreign shareholders are subject to 20% Corporate Income Tax, while Saudi/GCC shares are subject to Zakat (mixed entities calculate each proportionally).",
      },
      {
        id: "acc-3",
        question: "Are annual audited financial statements mandatory?",
        answer:
          "Yes. Foreign-owned Saudi companies must maintain proper books and file annual audited financial statements via Qawaem alongside annual ZATCA tax declarations.",
      },
      {
        id: "acc-4",
        question: "What is withholding tax on foreign vendor payments?",
        answer:
          "Payments from a Saudi entity to non-resident foreign parties (including parent-company technical fees, royalties, or services) can trigger Saudi withholding tax obligations tracked during monthly bookkeeping.",
      },
    ],
    relatedSlugs: [
      "payroll-assistance",
      "compliance-services",
      "business-setup",
    ],
  },
  {
    slug: "payroll-assistance",
    title: "Payroll Assistance",
    shortSummary:
      "Monthly salary processing, Mudad Wage Protection System (WPS) compliance, GOSI matching, and statutory end-of-service tracking.",
    icon: "receipt",
    whatItIs:
      "Monthly Saudi payroll administration built to keep registered Qiwa contracts, GOSI insured wages, and Mudad Wage Protection System (WPS) salary transfers completely aligned—protecting your company from portal compliance blocks.",
    whoNeedsIt: [
      "Saudi employers required to submit monthly WPS salary verification files via Mudad.",
      "Subsidiaries wanting accurate calculations for basic pay, allowances, deductions, and overtime.",
      "Teams preventing WPS mismatches that can restrict Qiwa work permits and visa renewals.",
      "Businesses tracking statutory Saudi Labor Law end-of-service benefit accruals.",
    ],
    whatsIncluded: [
      {
        title: "Monthly payroll computation",
        description:
          "Calculate basic salaries, housing/transport allowances, overtime, unpaid leave, and deductions.",
        icon: "calculator",
      },
      {
        title: "Mudad / WPS file formatting",
        description:
          "Generate bank-compatible WPS salary transfer sheets and track monthly Mudad clearance.",
        icon: "receipt",
      },
      {
        title: "GOSI & Qiwa synchronization",
        description:
          "Reconcile salary registers directly against active Qiwa contracts and GOSI insured amounts.",
        icon: "shield-check",
      },
      {
        title: "Payslips & end-of-service math",
        description:
          "Issue clear employee payslips and compute accurate Saudi Labor Law end-of-service settlements.",
        icon: "file-check",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Baseline payroll & portal setup",
        description:
          "Verify employee IBANs, registered Qiwa contract figures, and GOSI salary records.",
      },
      {
        number: "02",
        title: "Monthly attendance & changes",
        description:
          "Collect approved joiners, leavers, overtime, bonuses, and leave adjustments ahead of cut-off.",
      },
      {
        number: "03",
        title: "Payroll sign-off & WPS file",
        description:
          "Deliver final payroll register and WPS upload file for bank transfer execution.",
      },
      {
        number: "04",
        title: "Mudad confirmation & journal",
        description:
          "Verify Mudad salary clearance status and pass payroll entries to accounting.",
      },
    ],
    documentsRequired: [
      "Active corporate Saudi bank account enabled for WPS salary files.",
      "Verified employee IBAN numbers, Qiwa contract breakdowns, and GOSI records.",
      "Monthly management-approved variable pay or deduction notes.",
    ],
    timeAndCost: {
      timelineLabel: "Monthly cycle",
      timelineNote:
        "Payroll runs follow a fixed monthly calendar set ahead of bank transfers and Mudad filing windows.",
      pricingLabel: "Advisory scope",
      pricingNote: DEFAULT_FEE_NOTE,
      governmentFeesNote: DEFAULT_GOV_NOTE,
    },
    faqs: [
      {
        id: "pay-1",
        question: "Why must Mudad WPS salaries match Qiwa contracts and GOSI?",
        answer:
          "Mudad cross-checks bank salary transfers against registered Qiwa contracts and GOSI declarations. Large unexplained gaps or missed months can trigger WPS violations and restrict Qiwa portal services.",
      },
      {
        id: "pay-2",
        question: "When must an employer begin Mudad WPS filings?",
        answer:
          "As soon as the company employs staff registered on GOSI and Qiwa and executes monthly salary disbursements.",
      },
      {
        id: "pay-3",
        question: "Do you compute end-of-service benefits under Saudi Labor Law?",
        answer:
          "Yes. Final settlements calculate statutory end-of-service entitlements and unused annual leave accurately based on contract type and termination reason.",
      },
      {
        id: "pay-4",
        question: "Can payroll summaries integrate directly into monthly bookkeeping?",
        answer:
          "Yes, monthly salary and GOSI journals pass straight into your accounting ledger.",
      },
    ],
    relatedSlugs: [
      "hr-services",
      "accountancy-and-bookkeeping",
      "compliance-services",
    ],
  },
  {
    slug: "compliance-services",
    title: "Compliance Services",
    shortSummary:
      "Proactive annual and monthly calendar oversight across MISA, Ministry of Commerce, ZATCA, Qawaem, Qiwa, GOSI, Mudad, and SPL.",
    icon: "shield-check",
    whatItIs:
      "Ongoing regulatory governance keeping your Saudi entity continuously in good standing across licensing, commercial, tax, and labor portals—so annual renewals, portal audits, and tender eligibility checks pass cleanly.",
    whoNeedsIt: [
      "Foreign-owned LLCs and branches wanting one accountable compliance calendar across ministries.",
      "Remote parent-company boards requiring clear visibility over Saudi statutory obligations.",
      "Companies preparing for MISA renewals, bank KYC reviews, or enterprise vendor onboarding.",
      "Active entities remediating missed filings, expired certificates, or portal alerts.",
    ],
    whatsIncluded: [
      {
        title: "Master compliance calendar",
        description:
          "Central tracking of MISA license renewals, CR dates, Chamber membership, and municipal permits.",
        icon: "folder-check",
      },
      {
        title: "Tax & Qawaem filing tracking",
        description:
          "Advance reminders and coordination across VAT, withholding tax, annual tax returns, and Qawaem.",
        icon: "receipt",
      },
      {
        title: "Labor & Nitaqat health checks",
        description:
          "Regular reviews of Qiwa contract compliance, GOSI balances, Nitaqat band, and Mudad WPS scores.",
        icon: "shield-check",
      },
      {
        title: "Timely renewal submissions",
        description:
          "Process annual confirmations and portal updates well before penalty or suspension triggers.",
        icon: "send",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Portal health baseline audit",
        description:
          "Audit current standing across MISA, MoC, ZATCA, Qawaem, Qiwa, GOSI, Mudad, and SPL.",
      },
      {
        number: "02",
        title: "Remediation plan (if needed)",
        description:
          "Clear any overdue filings, address expirations, or portal mismatches before new applications.",
      },
      {
        number: "03",
        title: "Calendar & alert workflow",
        description:
          "Map monthly, quarterly, and annual obligations with clear document lead times.",
      },
      {
        number: "04",
        title: "Ongoing filing & archive",
        description:
          "Execute renewals and maintain an audit-ready digital compliance binder.",
      },
    ],
    documentsRequired: [
      "Current Commercial Registration, MISA license, AoA, and ZATCA certificates.",
      "Portal extracts or authorized access across Saudi government business platforms.",
      "Prior annual financial statement upload confirmations where already operating.",
    ],
    timeAndCost: {
      timelineLabel: "Engagement cycle",
      timelineNote:
        "Baseline audits start immediately upon onboarding, followed by continuous annual compliance cycles.",
      pricingLabel: "Advisory scope",
      pricingNote: DEFAULT_FEE_NOTE,
      governmentFeesNote: DEFAULT_GOV_NOTE,
    },
    faqs: [
      {
        id: "comp-1",
        question: "Must MISA investment licenses be renewed annually?",
        answer:
          "Yes. Foreign investment registrations/licenses require timely annual renewal and ongoing compliance confirmations through MISA.",
      },
      {
        id: "comp-2",
        question: "What happens if a Saudi portal or license expires?",
        answer:
          "Expired MISA, CR, ZATCA, or National Address records can suspend Chamber attestations, freeze corporate bank accounts, and block visa issuance until regularized.",
      },
      {
        id: "comp-3",
        question: "Can you audit and fix a company that already has overdue filings?",
        answer:
          "Yes. We begin with a multi-portal diagnostic audit and map the exact sequence to clear restrictions.",
      },
      {
        id: "comp-4",
        question: "Do you coordinate with external SOCPA auditors during annual compliance?",
        answer:
          "Yes, we help prepare statutory corporate and accounting files for external audit and Qawaem filing.",
      },
    ],
    relatedSlugs: [
      "corporate-services",
      "accountancy-and-bookkeeping",
      "pro-services",
    ],
  },
  {
    slug: "corporate-services",
    title: "Corporate Services",
    shortSummary:
      "Share transfers, Articles of Association amendments, General Manager updates, capital revisions, and orderly entity closures.",
    icon: "briefcase",
    whatItIs:
      "Corporate secretarial and restructuring filings for active Saudi entities—coordinating MISA pre-approvals, Ministry of Commerce AoA modifications, management transitions, and compliant de-registration or liquidation.",
    whoNeedsIt: [
      "Companies appointing a new permanent General Manager or updating authorized bank signatories.",
      "Shareholders executing equity transfers, bringing in Saudi/foreign partners, or increasing capital.",
      "Operating businesses adding branches, changing company names, or adjusting CR activity codes.",
      "Groups winding down a completed project branch or liquidating an inactive LLC cleanly.",
    ],
    whatsIncluded: [
      {
        title: "AoA & CR amendments",
        description:
          "Draft bilingual amendment resolutions and process Ministry of Commerce filings cleanly.",
        icon: "file-check",
      },
      {
        title: "MISA equity & capital updates",
        description:
          "Secure required MISA approvals whenever foreign shareholding percentages or capital change.",
        icon: "scale",
      },
      {
        title: "General Manager transitions",
        description:
          "Replace interim or outgoing managers and synchronize updated authority across portals and banks.",
        icon: "user-check",
      },
      {
        title: "Orderly de-registration",
        description:
          "Coordinate ZATCA final tax clearance, GOSI/Qiwa closure, MISA cancellation, and CR removal.",
        icon: "shield-check",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Corporate action scoping",
        description:
          "Confirm required MISA pre-approvals, tax/labor clearances, and notary steps for your update.",
      },
      {
        number: "02",
        title: "Resolution drafting & attestation",
        description:
          "Prepare bilingual shareholders resolutions and verify any required foreign parent attestations.",
      },
      {
        number: "03",
        title: "MISA & MoC sequential filing",
        description:
          "Process approvals in order until revised Articles of Association and CR extract issue.",
      },
      {
        number: "04",
        title: "Bank & portal synchronization",
        description:
          "Update Chamber, Absher, Qiwa, and corporate bank signatory records.",
      },
    ],
    documentsRequired: [
      "Signed shareholders or board resolution authorizing the proposed amendment or closure.",
      "Current MISA license, Commercial Registration, and Articles of Association.",
      "Passports / Iqamas of incoming shareholders or newly appointed General Managers.",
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
        id: "corp-1",
        question: "Why do foreign-owned share transfers need MISA approval first?",
        answer:
          "Because foreign equity ownership is governed by MISA, Ministry of Commerce portals require updated MISA license approval before notarizing revised Articles of Association.",
      },
      {
        id: "corp-2",
        question: "Why is formal liquidation better than leaving an inactive CR unrenewed?",
        answer:
          "Leaving an inactive company open accumulates annual MISA/CR renewals, ZATCA zero-return penalties, and portal obligations. Orderly de-registration closes every authority liability cleanly.",
      },
      {
        id: "corp-3",
        question: "What clearances are required before closing a Saudi company?",
        answer:
          "Orderly wind-down requires clearing active employee sponsorships on Qiwa/GOSI, obtaining final ZATCA tax/zakat clearance, cancelling MISA licensing, and completing Ministry of Commerce de-registration.",
      },
      {
        id: "corp-4",
        question: "Can multiple corporate changes be combined in one filing?",
        answer:
          "Often yes—such as updating General Manager authority alongside an address or activity update—and we confirm the cleanest sequence beforehand.",
      },
    ],
    relatedSlugs: ["llc-formation", "compliance-services", "company-formation"],
  },
  {
    slug: "interim-general-manager",
    title: "Interim General Manager",
    shortSummary:
      "Governed transitional resident General Manager bridge solving the post-CR portal activation gap while permanent leadership relocates.",
    icon: "user-check",
    whatItIs:
      "A tightly scoped transitional management arrangement (subject to formal agreement and eligibility review) solving the common Saudi setup bottleneck: after CR issuance, several portals and banks require a locally resident General Manager with an active Iqama/Absher profile before your permanent GM finishes visa relocation.",
    whoNeedsIt: [
      "International founders whose permanent General Manager is still completing overseas visa attestation.",
      "Parent groups that cannot afford weeks of stalled portal activation between CR issuance and GM arrival.",
      "Subsidiaries seeking strict written authority limits and a pre-planned handover to permanent leadership.",
      "Teams pairing fast-track permanent GM visa processing with uninterrupted local portal onboarding.",
    ],
    whatsIncluded: [
      {
        title: "Strictly scoped mandate",
        description:
          "Written governance agreement and AoA authority limits defining exact permitted portal actions.",
        icon: "scale",
      },
      {
        title: "Resident-dependent portal setup",
        description:
          "Complete Absher, Qiwa, GOSI, Chamber, and National Address verifications requiring a local Iqama.",
        icon: "key-round",
      },
      {
        title: "Founder oversight & audit trail",
        description:
          "Every statutory filing and portal action proceeds only under documented parent-company sign-off.",
        icon: "shield-check",
      },
      {
        title: "Orderly transition to permanent GM",
        description:
          "Once your permanent GM obtains their Saudi Iqama via fast-track visa, execute AoA and portal handover cleanly.",
        icon: "user-check",
      },
    ],
    steps: [
      {
        number: "01",
        title: "Onboarding & mandate scope review",
        description:
          "Confirm eligibility, strict banking/contract restrictions, duration, and handover triggers.",
      },
      {
        number: "02",
        title: "Appointment in AoA / PoA",
        description:
          "Record scoped transitional authority inside incorporation filings or notarized Power of Attorney.",
      },
      {
        number: "03",
        title: "Activate portals & fast-track GM visa",
        description:
          "Activate Qiwa/employer accounts immediately and initiate your permanent GM's residency visa.",
      },
      {
        number: "04",
        title: "Formal handover amendment",
        description:
          "Transfer full General Manager title and bank signatory authority to permanent leadership upon Iqama issuance.",
      },
    ],
    documentsRequired: [
      "Board/shareholders resolution defining exact duration and explicit scope boundaries.",
      "Incorporation records and formal governance/indemnity service agreement (subject to review).",
      "Permanent General Manager passport and relocation schedule for handover planning.",
    ],
    timeAndCost: {
      timelineLabel: "Transitional term",
      timelineNote:
        "Structured strictly for defined bridge periods until permanent leadership holds an active Saudi Iqama.",
      pricingLabel: "Advisory scope",
      pricingNote: DEFAULT_FEE_NOTE,
      governmentFeesNote: DEFAULT_GOV_NOTE,
    },
    faqs: [
      {
        id: "igm-1",
        question: "Why do foreign investors run into a 'chicken-and-egg' GM delay?",
        answer:
          "You need an active Qiwa/company profile to sponsor the permanent GM's residency visa, yet activating key local portals and bank biometrics requires a resident signatory with an Iqama and Absher account. Interim management bridges that window.",
      },
      {
        id: "igm-2",
        question: "How is parent-company control protected during an interim GM arrangement?",
        answer:
          "Powers are strictly limited by written mandate and AoA wording—for example, restricting borrowing, asset sales, or unilateral banking moves—and paired with a pre-planned replacement resolution.",
      },
      {
        id: "igm-3",
        question: "Do permanent General Manager visas process faster than regular staff visas?",
        answer:
          "Yes, MISA/MHRSD frameworks provide priority fast-track processing for designated General Manager residency visas once the company's labor file is active.",
      },
      {
        id: "igm-4",
        question: "How do we transfer authority once our permanent GM arrives in Saudi Arabia?",
        answer:
          "Through a standard Articles of Association / CR amendment handled under Corporate Services, followed by portal and bank signatory updates.",
      },
    ],
    relatedSlugs: [
      "company-formation",
      "bank-account-opening",
      "corporate-services",
    ],
  },
];
