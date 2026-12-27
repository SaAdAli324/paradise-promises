import type { Metadata } from "next";
import { TravelFinalCtaSection } from "@/components/sections/travel/travel-final-cta-section";
import { TravelFleetDirectory } from "@/components/sections/travel/travel-fleet-directory";
import { TravelPageHero } from "@/components/sections/travel/travel-page-hero";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import { travelCategoryHeroes } from "@/content/travel/category-heroes";
import { getTravelFleetGroups } from "@/content/travel/fleet-data";
import { travelHomeSections } from "@/content/travel/travel-home-sections";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Our 14-Vehicle Private Fleet — Paradise Promises Travels & Tours",
  description:
    "Explore our 14-vehicle Saudi private fleet: Toyota Camry, Hyundai Sonata, Ford Taurus, Hyundai Staria, Starex, GMC Yukon XL, Chevrolet Suburban, Hiace, Coaster, Bus, S-Class, BMW 730i, Audi A6 & A4.",
  canonicalPath: "/travel/fleet",
});

export default function TravelFleetIndexPage() {
  const groups = getTravelFleetGroups();
  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.groupName, path: "/" },
      { name: "Travels & Tours", path: "/travel" },
      { name: "Our Fleet", path: "/travel/fleet" },
    ]),
  ]).replace(/</g, "\\u003c");

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <TravelPageHero
        breadcrumbs={[
          { label: "Travels & Tours", href: "/travel" },
          { label: "Our Fleet" },
        ]}
        eyebrow="14 Modern Vehicles"
        title="The Private Saudi Chauffeur Fleet"
        summary="Late-model executive sedans, spacious Staria and Starex family vans, GMC Yukon XL SUVs, Mercedes-Benz S-Class saloons, and group coaches."
        whatsappPrefill="Assalam-o-Alaikum Paradise Promises Travels & Tours, please help me select the best vehicle for our group."
        backgroundImage={travelCategoryHeroes.fleet}
      />

      <section className="bg-page py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <TravelFleetDirectory groups={groups} />
        </div>
      </section>

      <TravelFinalCtaSection data={travelHomeSections.finalCta} />
    </PageTransition>
  );
}
