import type { Metadata } from "next";
import { TravelFinalCtaSection } from "@/components/sections/travel/travel-final-cta-section";
import { TravelPageHero } from "@/components/sections/travel/travel-page-hero";
import { TravelZiyaratCard } from "@/components/sections/travel/travel-ziyarat-card";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import { travelCategoryHeroes } from "@/content/travel/category-heroes";
import { travelHomeSections } from "@/content/travel/travel-home-sections";
import { getAllTravelZiyarat } from "@/content/travel/ziyarat-data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Ziyarat & Sightseeing Tours — Paradise Promises Travels & Tours",
  description:
    "Private Ziyarat tours across Makkah, Madinah, Taif, Badr, and Jeddah with dedicated late-model vehicles.",
  canonicalPath: "/travel/ziyarat",
});

export default function TravelZiyaratIndexPage() {
  const destinations = getAllTravelZiyarat();
  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.groupName, path: "/" },
      { name: "Travels & Tours", path: "/travel" },
      { name: "Ziyarat & Sightseeing", path: "/travel/ziyarat" },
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
          { label: "Ziyarat & Sightseeing" },
        ]}
        eyebrow="Sacred & Scenic Excursions"
        title="Private Ziyarat Tours Across Saudi Arabia"
        summary="Unhurried private vehicles for Makkah, Madinah, Taif, and Badr Ziyarat—tailored to your family's pace and prayer schedule."
        whatsappPrefill="Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like a quote for private Ziyarat tours."
        backgroundImage={travelCategoryHeroes.ziyaratGuide}
      />

      <section className="bg-page py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {destinations.map((item, index) => (
              <TravelZiyaratCard
                key={item.slug}
                destination={{
                  id: item.slug,
                  tag: item.eyebrow,
                  title: item.title,
                  subtitle: item.shortSummary,
                  image: item.image,
                  alt: item.imageAlt,
                  href: `/travel/ziyarat/${item.slug}`,
                  whatsappPrefill: item.whatsappPrefill,
                }}
                variant="side"
                revealDelay={(index % 3) + 1}
              />
            ))}
          </div>
        </div>
      </section>

      <TravelFinalCtaSection data={travelHomeSections.finalCta} />
    </PageTransition>
  );
}
