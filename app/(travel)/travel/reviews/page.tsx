import type { Metadata } from "next";
import { TravelFinalCtaSection } from "@/components/sections/travel/travel-final-cta-section";
import { TravelPageHero } from "@/components/sections/travel/travel-page-hero";
import { TravelReviewsSection } from "@/components/sections/travel/travel-reviews-section";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import { travelCategoryHeroes } from "@/content/travel/category-heroes";
import { travelHomeSections } from "@/content/travel/travel-home-sections";
import { travelVerifiedClientReviews } from "@/content/travel/travel-reviews-data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Verified Client Reviews — Paradise Promises Travels & Tours",
  description:
    "Read verified WhatsApp feedback from pilgrims, families, and international guests who travelled across Saudi Arabia with Paradise Promises Travels & Tours.",
  canonicalPath: "/travel/reviews",
});

export default function TravelReviewsPage() {
  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.groupName, path: "/" },
      { name: "Travels & Tours", path: "/travel" },
      { name: "Client Reviews", path: "/travel/reviews" },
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
          { label: "Client Reviews" },
        ]}
        eyebrow="Verified WhatsApp Feedback"
        title="Client Reviews & Experiences"
        summary="Authentic feedback shared directly by pilgrims, families, and corporate guests after riding with our Saudi chauffeur team."
        whatsappPrefill="Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like to book private transport in Saudi Arabia."
        backgroundImage={travelCategoryHeroes.partnersInfo}
      />

      <TravelReviewsSection
        data={travelHomeSections.reviewsChapter}
        reviews={travelVerifiedClientReviews}
      />

      <TravelFinalCtaSection data={travelHomeSections.finalCta} />
    </PageTransition>
  );
}
