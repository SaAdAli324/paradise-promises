import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TravelVehicleTemplate } from "@/components/sections/travel/travel-vehicle-template";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import {
  getAllTravelVehicleSlugs,
  getRelatedTravelVehicles,
  getTravelVehicleBySlug,
} from "@/content/travel/fleet-data";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";

interface TravelVehicleRouteProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllTravelVehicleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: TravelVehicleRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = getTravelVehicleBySlug(slug);
  if (!vehicle) {
    return buildPageMetadata({
      title: "Our Fleet — Paradise Promises Travels & Tours",
      description: "Private chauffeur vehicles across Saudi Arabia.",
      canonicalPath: "/travel/fleet",
    });
  }

  return buildPageMetadata({
    title: `${vehicle.name} Private Chauffeur — Paradise Promises Travels & Tours`,
    description: vehicle.shortSummary,
    canonicalPath: `/travel/fleet/${vehicle.slug}`,
  });
}

async function TravelVehicleContent({ params }: TravelVehicleRouteProps) {
  const { slug } = await params;
  const vehicle = getTravelVehicleBySlug(slug);
  if (!vehicle) {
    notFound();
  }

  const related = getRelatedTravelVehicles(vehicle.relatedSlugs);
  const path = `/travel/fleet/${vehicle.slug}`;

  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.groupName, path: "/" },
      { name: "Travels & Tours", path: "/travel" },
      { name: "Our Fleet", path: "/travel/fleet" },
      { name: vehicle.name, path },
    ]),
    buildServiceJsonLd({
      name: `${vehicle.name} Private Transfer`,
      description: vehicle.shortSummary,
      areaServed: siteConfig.marketLabel,
      path,
    }),
    buildFaqJsonLd(vehicle.faqs),
  ]).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <TravelVehicleTemplate vehicle={vehicle} related={related} />
    </>
  );
}

export default function TravelVehicleDetailPage({
  params,
}: TravelVehicleRouteProps) {
  return (
    <PageTransition>
      <Suspense fallback={null}>
        <TravelVehicleContent params={params} />
      </Suspense>
    </PageTransition>
  );
}
