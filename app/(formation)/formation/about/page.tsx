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
  title: "About Us — Paradise Formations",
  description:
    "Learn about Paradise Formations' advisory desk in Madinah, our process, core standards, and corporate formation guidance across Saudi Arabia.",
  canonicalPath: "/formation/about",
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
