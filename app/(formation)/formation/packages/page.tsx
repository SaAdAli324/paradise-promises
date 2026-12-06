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
  title: "Formation Packages — Paradise Formations",
  description:
    "Compare structured Saudi company formation packages covering Core CR registration, Complete Launch, and ongoing first-year compliance care.",
  canonicalPath: "/formation/packages",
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
