import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TravelZiyaratTemplate } from "@/components/sections/travel/travel-ziyarat-template";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import {
  getAllTravelZiyaratSlugs,
  getRelatedTravelZiyarat,
  getTravelZiyaratBySlug,
} from "@/content/travel/ziyarat-data";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";

interface TravelZiyaratRouteProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllTravelZiyaratSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: TravelZiyaratRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const ziyarat = getTravelZiyaratBySlug(slug);
  if (!ziyarat) {
    return buildPageMetadata({
      title: "Ziyarat — Paradise Promises Travels & Tours",
      description: "Private Ziyarat tours in Saudi Arabia.",
      canonicalPath: "/travel/ziyarat",
    });
  }

  return buildPageMetadata({
    title: `${ziyarat.title} — Paradise Promises Travels & Tours`,
    description: ziyarat.shortSummary,
    canonicalPath: `/travel/ziyarat/${ziyarat.slug}`,
  });
}

async function TravelZiyaratContent({ params }: TravelZiyaratRouteProps) {
  const { slug } = await params;
  const ziyarat = getTravelZiyaratBySlug(slug);
  if (!ziyarat) {
    notFound();
  }

  const related = getRelatedTravelZiyarat(ziyarat.relatedSlugs);
  const path = `/travel/ziyarat/${ziyarat.slug}`;

  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.groupName, path: "/" },
      { name: "Travels & Tours", path: "/travel" },
      { name: "Ziyarat", path: "/travel/ziyarat" },
      { name: ziyarat.title, path },
    ]),
    buildServiceJsonLd({
      name: ziyarat.title,
      description: ziyarat.shortSummary,
      areaServed: siteConfig.marketLabel,
      path,
    }),
    buildFaqJsonLd(ziyarat.faqs),
  ]).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <TravelZiyaratTemplate ziyarat={ziyarat} related={related} />
    </>
  );
}

export default function TravelZiyaratDetailPage({
  params,
}: TravelZiyaratRouteProps) {
  return (
    <PageTransition>
      <Suspense fallback={null}>
        <TravelZiyaratContent params={params} />
      </Suspense>
    </PageTransition>
  );
}
