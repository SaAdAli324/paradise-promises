import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface PageMetadataInput {
  title: string;
  description: string;
  canonicalPath: string;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildPageMetadata({
  title,
  description,
  canonicalPath,
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title,
      description,
      type: "website",
      siteName: siteConfig.brandName,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.brandName,
    ...(siteConfig.canonicalBaseUrl ? { url: siteConfig.canonicalBaseUrl } : {}),
  };
}

export function buildBreadcrumbJsonLd(items: readonly BreadcrumbItem[]) {
  const baseUrl = siteConfig.canonicalBaseUrl ?? "";
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(baseUrl ? { item: `${baseUrl}${item.path}` } : {}),
    })),
  };
}
