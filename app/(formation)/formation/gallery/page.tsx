import type { Metadata } from "next";
import { FormationFinalCtaSection } from "@/components/sections/formation/formation-final-cta-section";
import { FormationGalleryBrowser } from "@/components/sections/formation/formation-gallery-browser";
import { FormationPageHero } from "@/components/sections/formation/formation-page-hero";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import { getFormationGalleryData } from "@/content/formation/clients-gallery-content";
import { getFormationInnerFinalCta } from "@/content/formation/formation-shared-cta";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Madinah Office & Saudi Business Gallery — Paradise Formations",
  description:
    "View our Madinah advisory office, executive consultation rooms, and the Saudi commercial districts where Paradise Formations clients establish their companies.",
  canonicalPath: "/formation/gallery",
  keywords: [
    "Paradise Formations Madinah office",
    "Paradise Promises office Saudi Arabia",
    "Saudi business setup advisors gallery",
  ],
});

export default function FormationGalleryPage() {
  const data = getFormationGalleryData();
  const finalCta = getFormationInnerFinalCta();

  const breadcrumbJson = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.brandName, path: "/" },
      { name: "Paradise Formations", path: "/formation" },
      { name: "Gallery", path: "/formation/gallery" },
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
          { label: "Gallery" },
        ]}
      />
      <FormationGalleryBrowser categories={data.categories} items={data.items} />
      <FormationFinalCtaSection data={finalCta} />
    </PageTransition>
  );
}
