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
  title: "Saudi Company Formation Cost & MISA Pricing — Paradise Formations",
  description:
    "Transparent Saudi company formation pricing and MISA license fee breakdown covering Services, Trading, Entrepreneur packages, PRO, and compliance, with government fees itemized separately.",
  canonicalPath: "/formation/pricing",
  keywords: [
    "Saudi company formation cost",
    "MISA license cost Saudi Arabia",
    "business setup price Saudi Arabia",
    "Saudi CR registration fee",
    "Paradise Formations pricing",
  ],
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
