import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TravelGuideTemplate } from "@/components/sections/travel/travel-guide-template";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import {
  getAllTravelGuideSlugs,
  getTravelGuideBySlug,
} from "@/content/travel/guide-data";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

interface TravelGuideRouteProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllTravelGuideSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: TravelGuideRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getTravelGuideBySlug(slug);
  if (!guide) {
    return buildPageMetadata({
      title: "Pilgrim Guide — Paradise Promises Travels & Tours",
      description: "Umrah pilgrim utilities and travel guidance.",
      canonicalPath: "/travel",
    });
  }

  return buildPageMetadata({
    title: `${guide.title} — Paradise Promises Travels & Tours`,
    description: guide.shortSummary,
    canonicalPath: `/travel/guide/${guide.slug}`,
  });
}

async function TravelGuideContent({ params }: TravelGuideRouteProps) {
  const { slug } = await params;
  const guide = getTravelGuideBySlug(slug);
  if (!guide) {
    notFound();
  }

  const path = `/travel/guide/${guide.slug}`;
  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.groupName, path: "/" },
      { name: "Travels & Tours", path: "/travel" },
      { name: guide.title, path },
    ]),
    buildFaqJsonLd(guide.faqs),
  ]).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <TravelGuideTemplate guide={guide} />
    </>
  );
}

export default function TravelGuideDetailPage({
  params,
}: TravelGuideRouteProps) {
  return (
    <PageTransition>
      <Suspense fallback={null}>
        <TravelGuideContent params={params} />
      </Suspense>
    </PageTransition>
  );
}
