import type { Metadata } from "next";
import { FormationFaqBand } from "@/components/sections/formation/formation-faq-band";
import { FormationFinalCtaSection } from "@/components/sections/formation/formation-final-cta-section";
import { FormationPackagesSections } from "@/components/sections/formation/formation-packages-sections";
import { FormationPageHero } from "@/components/sections/formation/formation-page-hero";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import { getFormationInnerFinalCta } from "@/content/formation/formation-shared-cta";
import { getFormationPackagesData } from "@/content/formation/pricing-packages-content";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Saudi Company Formation Packages (SAR 23,000+) — Paradise Formations",
  description:
    "Compare Saudi Arabia MISA company setup packages: Services License (SAR 23,000), Trade License (SAR 32,000), and Entrepreneur License (SAR 35,000) covering CR, AoA, and portal registrations.",
  canonicalPath: "/formation/packages",
  keywords: [
    "Saudi company formation packages",
    "MISA services license package SAR 23000",
    "Saudi trade license package SAR 32000",
    "Saudi entrepreneur license package SAR 35000",
    "Saudi business setup packages",
  ],
});

export default function FormationPackagesPage() {
  const data = getFormationPackagesData();
  const finalCta = getFormationInnerFinalCta();

  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.brandName, path: "/" },
      { name: "Paradise Formations", path: "/formation" },
      { name: "Packages", path: "/formation/packages" },
    ]),
    buildFaqJsonLd(data.faqs),
  ]).replace(/</g, "\\u003c");

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <FormationPageHero
        hero={data.hero}
        breadcrumbs={[
          { label: "Home", href: "/formation" },
          { label: "Packages" },
        ]}
      />
      <FormationPackagesSections data={data} />
      <FormationFaqBand
        headingId="packages-faq-heading"
        items={data.faqs}
        surface="card"
      />
      <FormationFinalCtaSection data={finalCta} />
    </PageTransition>
  );
}
