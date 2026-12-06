import type { Metadata } from "next";
import { FormationFaqBand } from "@/components/sections/formation/formation-faq-band";
import { FormationFinalCtaSection } from "@/components/sections/formation/formation-final-cta-section";
import { FormationPageHero } from "@/components/sections/formation/formation-page-hero";
import { FormationPricingSections } from "@/components/sections/formation/formation-pricing-sections";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import { getFormationInnerFinalCta } from "@/content/formation/formation-shared-cta";
import { getFormationPricingData } from "@/content/formation/pricing-packages-content";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Pricing — Paradise Formations",
  description:
    "How Paradise Formations scopes advisory quotes across MISA licensing, registration, PRO, and ongoing compliance, with official government fees itemized separately.",
  canonicalPath: "/formation/pricing",
});

export default function FormationPricingPage() {
  const data = getFormationPricingData();
  const finalCta = getFormationInnerFinalCta();

  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.brandName, path: "/" },
      { name: "Paradise Formations", path: "/formation" },
      { name: "Pricing", path: "/formation/pricing" },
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
          { label: "Pricing" },
        ]}
      />
      <FormationPricingSections data={data} />
      <FormationFaqBand
        headingId="pricing-faq-heading"
        items={data.faqs}
        surface="subtle"
      />
      <FormationFinalCtaSection data={finalCta} />
    </PageTransition>
  );
}
