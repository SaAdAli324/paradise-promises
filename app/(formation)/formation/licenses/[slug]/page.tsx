import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LicenseDetailTemplate } from "@/components/sections/formation/license-detail-template";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import {
  getAllFormationLicenseSlugs,
  getFormationLicenseBySlug,
  getRelatedFormationLicenses,
} from "@/content/formation/licenses-data";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";

interface LicenseRouteProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllFormationLicenseSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: LicenseRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const license = getFormationLicenseBySlug(slug);
  if (!license) {
    return buildPageMetadata({
      title: "License Guide — Paradise Formations",
      description: "Saudi MISA and business licensing guide.",
      canonicalPath: "/formation/licenses",
    });
  }

  const seoTitle = /saudi/i.test(license.title)
    ? `${license.title} — Paradise Formations`
    : `${license.title} in Saudi Arabia — Paradise Formations`;

  return buildPageMetadata({
    title: seoTitle,
    description: license.shortSummary,
    canonicalPath: `/formation/licenses/${license.slug}`,
    keywords: [
      license.title,
      `${license.title} Saudi Arabia`,
      license.issuingAuthority,
      "MISA license Saudi Arabia",
      "Saudi business license",
      "Paradise Formations",
    ],
  });
}

async function LicenseDetailContent({ params }: LicenseRouteProps) {
  const { slug } = await params;
  const license = getFormationLicenseBySlug(slug);
  if (!license) {
    notFound();
  }

  const related = getRelatedFormationLicenses(license.relatedSlugs);
  const path = `/formation/licenses/${license.slug}`;

  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.brandName, path: "/" },
      { name: "Paradise Formations", path: "/formation" },
      { name: "Licenses", path: "/formation/licenses" },
      { name: license.title, path },
    ]),
    buildServiceJsonLd({
      name: license.title,
      description: license.shortSummary,
      areaServed: siteConfig.marketLabel,
      path,
    }),
    buildFaqJsonLd(license.faqs),
  ]).replace(/</g, "\\u003c");

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <LicenseDetailTemplate license={license} relatedLicenses={related} />
    </PageTransition>
  );
}

export default function LicenseDetailPage({ params }: LicenseRouteProps) {
  return (
    <Suspense fallback={null}>
      <LicenseDetailContent params={params} />
    </Suspense>
  );
}
