import type { Metadata } from "next";
import { FormationAboutSections } from "@/components/sections/formation/formation-about-sections";
import { FormationAboutTrustSections } from "@/components/sections/formation/formation-about-trust-sections";
import { FormationFinalCtaSection } from "@/components/sections/formation/formation-final-cta-section";
import { FormationPageHero } from "@/components/sections/formation/formation-page-hero";
import { FormationProcessSection } from "@/components/sections/formation/formation-process-section";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import { getFormationAboutData } from "@/content/formation/about-content";
import {
  getFormationInnerFinalCta,
  getFormationProcessSteps,
} from "@/content/formation/formation-shared-cta";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Paradise Formations — Saudi Company Formation Advisors in Madinah",
  description:
    "With 11 years of experience and 50K+ clients, Paradise Formations (CR 7054627349) guides Pakistani and international founders through Saudi company formation, MISA licensing, and compliance.",
  canonicalPath: "/formation/about",
  keywords: [
    "About Paradise Formations",
    "Saudi company formation consultants Madinah",
    "MISA business setup advisors Saudi Arabia",
    "CR 7054627349",
    "Paradise Promises Group",
  ],
});

export default function FormationAboutPage() {
  const data = getFormationAboutData();
  const processData = getFormationProcessSteps();
  const finalCta = getFormationInnerFinalCta();

  const breadcrumbJson = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.brandName, path: "/" },
      { name: "Paradise Formations", path: "/formation" },
      { name: "About Us", path: "/formation/about" },
    ]),
  ]).replace(/</g, "\\u003c");

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJson }}
      />
      <FormationPageHero
        hero={data.hero}
        breadcrumbs={[
          { label: "Home", href: "/formation" },
          { label: "About Us" },
        ]}
      />
      <FormationAboutSections data={data} />
      <FormationProcessSection data={processData} />
      <FormationAboutTrustSections
        keyNumbers={data.keyNumbers}
        approvals={data.approvals}
      />
      <FormationFinalCtaSection data={finalCta} />
    </PageTransition>
  );
}
