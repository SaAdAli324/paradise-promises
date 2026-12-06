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
  title: "Gallery — Paradise Formations",
  description:
    "Explore Saudi commercial hubs, advisory consultations, and office environments across Paradise Formations.",
  canonicalPath: "/formation/gallery",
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
