import heroRiyadhKingFahdRoad from "@/public/images/formation/hero-riyadh-king-fahd-road.jpg";
import anabiyaMemonPhoto from "@/public/images/Team/Anabiya memon - operational & advisory manager.jpeg";
import munazzaMehmoodPhoto from "@/public/images/Team/munazza mehmood- corporate business manager.jpeg";
import salmanIqbalMemonPhoto from "@/public/images/Team/Salman iqbal memon -ceo.jpeg";
import type {
  FormationBlogPost,
  FormationPageHeroData,
} from "@/types/formation-pages";

export const blogIndexHeroData: FormationPageHeroData = {
  eyebrow: "Insights & Guides",
  title: "Practical guides on registering a business in Saudi Arabia",
  summary:
    "Clear, factual guides covering MISA investment licensing, LLC vs. foreign branch trade-offs, document legalization, and post-CR portal compliance.",
  ctaLabel: "Ask an advisor directly",
  ctaHref: "/formation/contact",
  backgroundPhoto: heroRiyadhKingFahdRoad,
};

const blogPosts: readonly FormationBlogPost[] = [
  {
    slug: "misa-license-overview-guide",
    title: "Understanding the MISA Investment License before you file",
    category: "Licensing",
    readingTime: "5 min read",
    publishedLabel: "Reference Guide",
    authorName: "Salman Iqbal Memon",
    authorRole: "Chief Executive Officer (CEO) · Paradise Formations",
    authorPhoto: salmanIqbalMemonPhoto,
    summary:
      "How the Ministry of Investment (MISA) dual-step licensing model works, how the Excluded Activities List affects eligibility, and why ISIC4 mapping comes first.",
    featured: true,
    sections: [
      {
        heading: "1. What MISA authorizes vs. Commercial Registration",
        paragraphs: [
          "For non-Saudi corporate or individual investors, securing an Investment Registration / License through the Ministry of Investment (MISA) and Invest Saudi is the mandatory first step. It authorizes foreign capital ownership in the Kingdom.",
          "Commercial Registration (CR) from the Ministry of Commerce via the Saudi Business Center comes second—creating the legal entity itself once MISA authorization is active.",
        ],
      },
      {
        heading: "2. Screening the Excluded Activities List",
        paragraphs: [
          "While Saudi Arabia permits 100% foreign ownership across most open economic sectors, MISA maintains a dynamic Excluded Activities List specifying activities reserved for Saudi participation or special conditions.",
          "Mapping your exact ISIC4 activity codes against that list before notarizing or attesting parent-company paperwork prevents filing rejections.",
        ],
      },
      {
        heading: "3. Standalone tracks vs. corporate parent tracks",
        paragraphs: [
          "Established foreign companies commonly enter under Services, Trading, or Industrial categories backed by parent incorporation and audited financial statements. By contrast, Entrepreneurial (incubator/VC-backed) and Professional licenses generally operate as dedicated standalone registrations.",
        ],
      },
    ],
    relatedSlugs: [
      "saudi-llc-vs-foreign-branch-structure",
      "essential-documents-and-attestations-guide",
    ],
  },
  {
    slug: "saudi-llc-vs-foreign-branch-structure",
    title: "Saudi Subsidiary LLC vs. Foreign Branch: Choosing an entity structure",
    category: "Company Setup",
    readingTime: "5 min read",
    publishedLabel: "Reference Guide",
    authorName: "Munazza Mehmood",
    authorRole: "Corporate Business Manager · Paradise Formations",
    authorPhoto: munazzaMehmoodPhoto,
    summary:
      "Comparing liability protection, business scope, tax treatment, and tender positioning between a Limited Liability Company (LLC) and a foreign branch.",
    sections: [
      {
        heading: "1. Legal personality and parent liability",
        paragraphs: [
          "A Saudi Limited Liability Company (LLC) is an independent legal entity whose liability is generally ring-fenced to its share capital—protecting the foreign parent company's global balance sheet.",
          "A foreign branch office is a direct legal extension of the parent company abroad, meaning parent exposure extends directly to Saudi branch obligations and liabilities.",
        ],
      },
      {
        heading: "2. Scope flexibility and governance",
        paragraphs: [
          "An LLC can hold broad commercial activities permitted under its MISA license and Articles of Association, accommodate future shareholders or local partners, and operate with a tailored local management mandate.",
          "A branch is normally restricted to the exact activities and name of its parent company and suits groups bidding directly on tenders that require parent track record.",
        ],
      },
      {
        heading: "3. Tax and audited financial reporting",
        paragraphs: [
          "Both a 100% foreign-owned LLC and a foreign branch are generally subject to 20% Corporate Income Tax on Saudi-sourced net profits and must maintain local books and file annual audited financial statements via Qawaem and ZATCA.",
        ],
      },
    ],
    relatedSlugs: [
      "misa-license-overview-guide",
      "post-registration-compliance-checklist",
    ],
  },
  {
    slug: "essential-documents-and-attestations-guide",
    title: "Preparing home-country documents and attestations for Saudi filing",
    category: "Documents",
    readingTime: "4 min read",
    publishedLabel: "Reference Guide",
    authorName: "Anabiya Memon",
    authorRole: "Operational & Advisory Manager · Paradise Formations",
    authorPhoto: anabiyaMemonPhoto,
    summary:
      "How Pakistani and international founders prepare parent-company certificates, audited financial statements, resolutions, and Embassy/Apostille attestations cleanly.",
    sections: [
      {
        heading: "1. Core foreign corporate shareholder file",
        paragraphs: [
          "Standard corporate MISA applications typically require the foreign parent company's Certificate of Incorporation / Commercial Registration, Memorandum and Articles of Association, board/shareholders resolution authorizing Saudi establishment, and latest audited annual financial statements where required by the track.",
        ],
      },
      {
        heading: "2. Embassy legalization vs. Apostille",
        paragraphs: [
          "Documents issued abroad require official home-country notarization, Ministry of Foreign Affairs (MOFA) certification, and Saudi Embassy attestation—or Apostille certification where issued in an eligible Apostille jurisdiction—followed by Saudi MOFA authentication and certified Arabic translation.",
        ],
      },
      {
        heading: "3. Pre-checking wording before notarization",
        paragraphs: [
          "Have your Saudi advisor verify exact shareholder percentages, ISIC scope, General Manager passport details, and banking authority clauses before notarizing resolutions so you never repeat costly embassy legalization cycles.",
        ],
      },
    ],
    relatedSlugs: [
      "misa-license-overview-guide",
      "saudi-llc-vs-foreign-branch-structure",
    ],
  },
  {
    slug: "post-registration-compliance-checklist",
    title: "Post-CR checklist: ZATCA, Qiwa, GOSI, Mudad, and bank readiness",
    category: "Compliance",
    readingTime: "5 min read",
    publishedLabel: "Reference Guide",
    authorName: "Anabiya Memon",
    authorRole: "Operational & Advisory Manager · Paradise Formations",
    authorPhoto: anabiyaMemonPhoto,
    summary:
      "Commercial Registration is day one—here is the exact portal and banking sequence every foreign-owned Saudi entity completes before full operations.",
    sections: [
      {
        heading: "1. National Address, Chamber & ZATCA onboarding",
        paragraphs: [
          "Immediately after CR issuance, activate your corporate National Address via Saudi Post (SPL), confirm Chamber of Commerce membership, and complete ZATCA tax/zakat registration.",
          "Monitor taxable turnover against Saudi VAT thresholds (SAR 375,000 mandatory / SAR 187,500 voluntary) and ensure e-invoicing (Fatoora) readiness from day one of invoicing.",
        ],
      },
      {
        heading: "2. Labor portals: Qiwa, GOSI & Mudad WPS",
        paragraphs: [
          "Before hiring, activate GOSI social insurance and Qiwa employer portals—every employee contract must be issued digitally via Qiwa, matched on GOSI, and settled monthly through Mudad's Wage Protection System (WPS) while monitoring Nitaqat Saudization ratios.",
        ],
      },
      {
        heading: "3. Bank KYC and resident General Manager biometrics",
        paragraphs: [
          "Saudi corporate banks conduct rigorous AML/KYC checks and normally require the authorized local signatory to hold an active Saudi Iqama and Absher profile. Fast-tracking the General Manager residency visa (or bridging carefully with governed interim management) keeps banking on schedule.",
        ],
      },
    ],
    relatedSlugs: [
      "saudi-llc-vs-foreign-branch-structure",
      "essential-documents-and-attestations-guide",
    ],
  },
];

export const blogCategories: readonly string[] = [
  "All",
  "Licensing",
  "Company Setup",
  "Documents",
  "Compliance",
];

export function getAllBlogPosts(): readonly FormationBlogPost[] {
  return blogPosts;
}

export function getAllBlogSlugs(): string[] {
  return blogPosts.map((post) => post.slug);
}

export function getBlogPostBySlug(slug: string): FormationBlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedBlogPosts(
  slugs: readonly string[]
): readonly FormationBlogPost[] {
  return slugs
    .map((slug) => getBlogPostBySlug(slug))
    .filter((post): post is FormationBlogPost => Boolean(post));
}
