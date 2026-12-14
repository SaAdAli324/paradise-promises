import type { Metadata } from "next";
import { FormationClientsSections } from "@/components/sections/formation/formation-clients-sections";
import { FormationFinalCtaSection } from "@/components/sections/formation/formation-final-cta-section";
import { FormationPageHero } from "@/components/sections/formation/formation-page-hero";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import { getFormationClientsData } from "@/content/formation/clients-gallery-content";
import { getFormationInnerFinalCta } from "@/content/formation/formation-shared-cta";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Clients & Verified Reviews — Paradise Formations Saudi Arabia",
  description:
    "Explore companies served by Paradise Formations across Saudi Arabia, real formation engagement scenarios, and verified client reviews on Facebook.",
  canonicalPath: "/formation/clients",
  keywords: [
    "Paradise Formations reviews",
    "Saudi company formation clients",
    "Paradise Formations client testimonials",
    "Saudi business setup case studies",
  ],
});

export default function FormationClientsPage() {
  const data = getFormationClientsData();
  const finalCta = getFormationInnerFinalCta();

  const breadcrumbJson = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.brandName, path: "/" },
      { name: "Paradise Formations", path: "/formation" },
      { name: "Our Clients", path: "/formation/clients" },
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
          { label: "Our Clients" },
        ]}
      />
      <FormationClientsSections data={data} />
      <FormationFinalCtaSection data={finalCta} />
    </PageTransition>
  );
}
