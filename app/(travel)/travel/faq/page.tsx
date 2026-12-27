import type { Metadata } from "next";
import { TravelFaqBand } from "@/components/sections/travel/travel-faq-band";
import { TravelFinalCtaSection } from "@/components/sections/travel/travel-final-cta-section";
import { TravelPageHero } from "@/components/sections/travel/travel-page-hero";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import { travelCategoryHeroes } from "@/content/travel/category-heroes";
import { travelFaqGroups } from "@/content/travel/partners-and-legal-data";
import { travelHomeSections } from "@/content/travel/travel-home-sections";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Frequently Asked Questions — Paradise Promises Travels & Tours",
  description:
    "Answers on private Umrah transport, flight delay monitoring, vehicle selection, Badr stops, and booking confirmations.",
  canonicalPath: "/travel/faq",
});

const SURFACES = ["card", "page", "sage"] as const;

export default function TravelFaqPage() {
  const allFaqItems = travelFaqGroups.flatMap((group) => group.items);
  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.groupName, path: "/" },
      { name: "Travels & Tours", path: "/travel" },
      { name: "FAQs", path: "/travel/faq" },
    ]),
    buildFaqJsonLd(allFaqItems),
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
          { label: "FAQs" },
        ]}
        eyebrow="Frequently Asked Questions"
        title="Questions Before You Travel"
        summary="Everything you need to know about reserving private airport pickups, inter-city transfers, Ziyarat tours, and pilgrim support."
        whatsappPrefill="Assalam-o-Alaikum Paradise Promises Travels & Tours, I have a question about booking transport."
        backgroundImage={travelCategoryHeroes.partnersInfo}
      />

      {travelFaqGroups.map((group, index) => (
        <TravelFaqBand
          key={group.id}
          id={`faq-band-${group.id}`}
          headingId={`faq-group-${group.id}`}
          eyebrow={group.eyebrow}
          heading={group.title}
          summary={group.summary}
          items={group.items}
          image={group.image}
          imageAlt={group.imageAlt}
          surface={SURFACES[index % SURFACES.length]}
        />
      ))}

      <TravelFinalCtaSection data={travelHomeSections.finalCta} />
    </PageTransition>
  );
}
