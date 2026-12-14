import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { ServiceDetailTemplate } from "@/components/sections/formation/service-detail-template";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import {
  getAllFormationServiceSlugs,
  getFormationServiceBySlug,
  getRelatedFormationServices,
  SERVICE_SLUG_REDIRECTS,
} from "@/content/formation/services-data";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";

interface ServiceRouteProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllFormationServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ServiceRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getFormationServiceBySlug(slug);
  if (!service) {
    return buildPageMetadata({
      title: "Service — Paradise Formations",
      description: "Saudi company formation and corporate compliance service.",
      canonicalPath: "/formation/services",
    });
  }

  const seoTitle = /saudi/i.test(service.title)
    ? `${service.title} — Paradise Formations`
    : `${service.title} in Saudi Arabia — Paradise Formations`;

  return buildPageMetadata({
    title: seoTitle,
    description: service.shortSummary,
    canonicalPath: `/formation/services/${service.slug}`,
    keywords: [
      service.title,
      `${service.title} Saudi Arabia`,
      `${service.title} KSA`,
      "Saudi company formation",
      "Paradise Formations",
    ],
  });
}

async function ServiceDetailContent({ params }: ServiceRouteProps) {
  const { slug } = await params;

  const redirectTarget = SERVICE_SLUG_REDIRECTS[slug];
  if (redirectTarget) {
    redirect(redirectTarget);
  }

  const service = getFormationServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const related = getRelatedFormationServices(service.relatedSlugs);
  const path = `/formation/services/${service.slug}`;

  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.brandName, path: "/" },
      { name: "Paradise Formations", path: "/formation" },
      { name: "Services", path: "/formation/services" },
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
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <ServiceDetailTemplate service={service} relatedServices={related} />
    </PageTransition>
  );
}

export default function ServiceDetailPage({ params }: ServiceRouteProps) {
  return (
    <Suspense fallback={null}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}
