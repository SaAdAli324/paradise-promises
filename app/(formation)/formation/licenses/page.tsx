import type { Metadata } from "next";
import { FormationDirectoryGrid } from "@/components/sections/formation/formation-directory-grid";
import { FormationFaqBand } from "@/components/sections/formation/formation-faq-band";
import { FormationFinalCtaSection } from "@/components/sections/formation/formation-final-cta-section";
import { FormationLicenseComparisonTable } from "@/components/sections/formation/formation-license-comparison-table";
import { FormationPageHero } from "@/components/sections/formation/formation-page-hero";
import { FormationSectionHeader } from "@/components/sections/formation/formation-section-header";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import { getFormationInnerFinalCta } from "@/content/formation/formation-shared-cta";
import {
  getAllFormationLicenses,
  licensesOverviewData,
} from "@/content/formation/licenses-data";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Saudi MISA Investment & Business Licenses Guide — Paradise Formations",
  description:
    "Compare all ten Saudi business and MISA investment licenses: Services, Trading, Entrepreneur, Professional, Industrial, Mining, Real Estate, Agricultural, and TGA transport licenses.",
  canonicalPath: "/formation/licenses",
  keywords: [
    "MISA license Saudi Arabia",
    "Saudi investment license types",
    "Saudi trading license foreign ownership",
    "Saudi entrepreneur license MISA",
    "TGA transport license Saudi Arabia",
    "Saudi services license",
  ],
});

export default function FormationLicensesPage() {
  const licenses = getAllFormationLicenses();
  const finalCta = getFormationInnerFinalCta();

  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.brandName, path: "/" },
      { name: "Paradise Formations", path: "/formation" },
      { name: "Licenses", path: "/formation/licenses" },
    ]),
    buildFaqJsonLd(licensesOverviewData.faqs),
  ]).replace(/</g, "\\u003c");

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <FormationPageHero
        hero={licensesOverviewData.hero}
        breadcrumbs={[
          { label: "Home", href: "/formation" },
          { label: "Licenses" },
        ]}
      />

      <section aria-labelledby="licenses-choose-heading" className="border-b border-border-subtle bg-subtle py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <FormationSectionHeader
            id="licenses-choose-heading"
            eyebrow={licensesOverviewData.intro.eyebrow}
            heading={licensesOverviewData.intro.heading}
          />
          <div className="mt-6 grid max-w-4xl grid-cols-1 gap-6 text-start text-base leading-relaxed text-ink-secondary md:grid-cols-2">
            {licensesOverviewData.intro.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <FormationDirectoryGrid
        id="all-licenses-grid-heading"
        eyebrow="Saudi License Categories"
        heading="Ten licensing pathways supported"
        items={licenses.map((license) => ({
          slug: license.slug,
          href: `/formation/licenses/${license.slug}`,
          title: license.title,
          description: license.shortSummary,
          icon: license.icon,
          badgeText: license.issuingAuthority,
          featured: license.featured,
        }))}
        ctaLabel="Inspect license guide"
      />

      <FormationLicenseComparisonTable licenses={licenses} />

      <FormationFaqBand
        headingId="licenses-overview-faq-heading"
        items={licensesOverviewData.faqs}
        surface="subtle"
      />
      <FormationFinalCtaSection data={finalCta} />
    </PageTransition>
  );
}
