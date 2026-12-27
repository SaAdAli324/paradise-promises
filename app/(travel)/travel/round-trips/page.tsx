import type { Metadata } from "next";
import { TravelFinalCtaSection } from "@/components/sections/travel/travel-final-cta-section";
import { TravelPageHero } from "@/components/sections/travel/travel-page-hero";
import { TravelRoundTripsPageView } from "@/components/sections/travel/travel-round-trips-page-view";
import { TravelRoundTripFleetStrip } from "@/components/sections/travel/travel-round-trip-fleet-strip";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import {
  travelRoundTripComparison,
  travelRoundTripFaqs,
  travelRoundTripPackages,
} from "@/content/travel/routes-and-cities-data";
import { travelCategoryHeroes } from "@/content/travel/category-heroes";
import { travelHomeSections } from "@/content/travel/travel-home-sections";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Umrah Round-Trip Packages (A, B, C & Custom) — Paradise Promises Travels & Tours",
  description:
    "Compare Round Trip A (Jeddah arrival), Round Trip B (Madinah arrival), Round Trip C (dual-Makkah), and custom Haramain Rail private transport plans.",
  canonicalPath: "/travel/round-trips",
});

export default function TravelRoundTripsPage() {
  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.groupName, path: "/" },
      { name: "Travels & Tours", path: "/travel" },
      { name: "Round Trips", path: "/travel/round-trips" },
    ]),
    buildFaqJsonLd(travelRoundTripFaqs),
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
          { label: "Round-Trip Packages" },
        ]}
        eyebrow="Complete Multi-Leg Circuits"
        title="Umrah Round-Trip Packages"
        summary="Bundle your airport reception, Makkah and Madinah inter-city transfers, optional Ziyarat, and final departure under one coordinated schedule."
        whatsappPrefill="Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like a quote for a complete Umrah Round Trip package."
        backgroundImage={travelCategoryHeroes.services}
      />

      <TravelRoundTripsPageView
        packages={travelRoundTripPackages}
        comparison={travelRoundTripComparison}
        faqs={travelRoundTripFaqs}
      />

      <TravelRoundTripFleetStrip />

      <TravelFinalCtaSection data={travelHomeSections.finalCta} />
    </PageTransition>
  );
}
