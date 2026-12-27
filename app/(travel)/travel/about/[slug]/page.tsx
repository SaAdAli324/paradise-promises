import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TravelAboutSubpageTemplate } from "@/components/sections/travel/travel-about-subpage-template";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import {
  getAllTravelAboutSlugs,
  getRelatedTravelAbout,
  getTravelAboutBySlug,
} from "@/content/travel/about-data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

interface TravelAboutRouteProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllTravelAboutSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: TravelAboutRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getTravelAboutBySlug(slug);
  if (!page) {
    return buildPageMetadata({
      title: "About Us — Paradise Promises Travels & Tours",
      description: "About Paradise Promises Travels & Tours in Saudi Arabia.",
      canonicalPath: "/travel/about",
    });
  }

  return buildPageMetadata({
    title: `${page.title} — Paradise Promises Travels & Tours`,
    description: page.shortSummary,
    canonicalPath: `/travel/about/${page.slug}`,
  });
}

async function TravelAboutContent({ params }: TravelAboutRouteProps) {
  const { slug } = await params;
  const page = getTravelAboutBySlug(slug);
  if (!page) {
    notFound();
  }

  const related = getRelatedTravelAbout(page.relatedSlugs);
  const path = `/travel/about/${page.slug}`;
  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.groupName, path: "/" },
      { name: "Travels & Tours", path: "/travel" },
      { name: "About Us", path: "/travel/about" },
      { name: page.title, path },
    ]),
  ]).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <TravelAboutSubpageTemplate page={page} related={related} />
    </>
  );
}

export default function TravelAboutSubpageRoute({
  params,
}: TravelAboutRouteProps) {
  return (
    <PageTransition>
      <Suspense fallback={null}>
        <TravelAboutContent params={params} />
      </Suspense>
    </PageTransition>
  );
}
