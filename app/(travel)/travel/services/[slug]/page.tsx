import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TravelServiceTemplate } from "@/components/sections/travel/travel-service-template";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import {
  getAllTravelServiceSlugs,
  getRelatedTravelServices,
  getTravelServiceBySlug,
} from "@/content/travel/services-data";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";

interface TravelServiceRouteProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllTravelServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: TravelServiceRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getTravelServiceBySlug(slug);
  if (!service) {
    return buildPageMetadata({
      title: "Services — Paradise Promises Travels & Tours",
      description: "Private Umrah and Saudi ground transport services.",
      canonicalPath: "/travel/services",
    });
  }

  return buildPageMetadata({
    title: `${service.title} — Paradise Promises Travels & Tours`,
    description: service.shortSummary,
    canonicalPath: `/travel/services/${service.slug}`,
  });
}

async function TravelServiceContent({ params }: TravelServiceRouteProps) {
  const { slug } = await params;
  const service = getTravelServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const related = getRelatedTravelServices(service.relatedSlugs);
  const path = `/travel/services/${service.slug}`;

  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.groupName, path: "/" },
      { name: "Travels & Tours", path: "/travel" },
      { name: "Services", path: "/travel/services" },
      { name: service.title, path },
    ]),
    buildServiceJsonLd({
      name: service.title,
      description: service.shortSummary,
      areaServed: siteConfig.marketLabel,
      path,
    }),
    buildFaqJsonLd(service.faqs),
  ]).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <TravelServiceTemplate service={service} related={related} />
    </>
  );
}

export default function TravelServiceDetailPage({
  params,
}: TravelServiceRouteProps) {
  return (
    <PageTransition>
      <Suspense fallback={null}>
        <TravelServiceContent params={params} />
      </Suspense>
    </PageTransition>
  );
}
