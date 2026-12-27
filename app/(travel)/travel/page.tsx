import type { Metadata } from "next";
import { TravelFaqSection } from "@/components/sections/travel/travel-faq-section";
import { TravelFinalCtaSection } from "@/components/sections/travel/travel-final-cta-section";
import { TravelFleetSection } from "@/components/sections/travel/travel-fleet-section";
import { TravelHeroSection } from "@/components/sections/travel/travel-hero-section";
import { TravelPartnerLogosSection } from "@/components/sections/travel/travel-partner-logos-section";
import { TravelPilgrimDeskSection } from "@/components/sections/travel/travel-pilgrim-desk-section";
import { TravelProcessSection } from "@/components/sections/travel/travel-process-section";
import { TravelReviewsSection } from "@/components/sections/travel/travel-reviews-section";
import { TravelRoutesSection } from "@/components/sections/travel/travel-routes-section";
import { TravelZiyaratSection } from "@/components/sections/travel/travel-ziyarat-section";
import { PageTransition } from "@/components/ui/page-transition";
import { getDepartmentById } from "@/config/departments";
import { siteConfig } from "@/config/site";
import { getTravelHomeData } from "@/content/travel/travel-home-content";
import { travelVerifiedClientReviews } from "@/content/travel/travel-reviews-data";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Private Umrah Transport, Airport Transfers & Ziyarat — Paradise Promises Travels & Tours",
  description:
    "Book private Jeddah & Madinah airport transfers, Makkah–Madinah intercity travel, Haramain rail pickups, and Ziyarat tours in modern sedans, Staria vans, GMC SUVs, and coaches across Saudi Arabia.",
  canonicalPath: "/travel",
  keywords: [
    "Paradise Promises Travels and Tours",
    "Umrah transport Saudi Arabia",
    "Jeddah airport to Makkah private transfer",
    "Makkah to Madinah private taxi",
    "Madinah Ziyarat tours",
    "GMC Yukon Umrah transport",
    "Hyundai Staria Makkah Madinah",
  ],
});

export default function TravelHomePage() {
  const department = getDepartmentById("travel");
  const data = getTravelHomeData();

  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.groupName, path: "/" },
      { name: department.name, path: department.href },
    ]),
    buildServiceJsonLd({
      name: department.name,
      description: data.hero.paragraph,
      areaServed: siteConfig.marketLabel,
      path: department.href,
    }),
    buildFaqJsonLd(data.faqChapter.items),
  ]).replace(/</g, "\\u003c");

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <TravelHeroSection hero={data.hero} boardingPass={data.boardingPass} />
      <TravelFleetSection data={data.fleetChapter} />
      <TravelRoutesSection data={data.routesChapter} />
      <TravelZiyaratSection data={data.ziyaratChapter} />
      <TravelPilgrimDeskSection data={data.pilgrimDeskChapter} />
      <TravelProcessSection data={data.processChapter} />
      <TravelReviewsSection
        data={data.reviewsChapter}
        reviews={travelVerifiedClientReviews}
      />
      <TravelPartnerLogosSection surface="page" showPartnersLink />
      <TravelFaqSection data={data.faqChapter} />
      <TravelFinalCtaSection data={data.finalCta} />
    </PageTransition>
  );
}
