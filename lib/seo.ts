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

export interface ServiceJsonLdInput {
  name: string;
  description: string;
  areaServed: string;
  path: string;
}

export interface FaqJsonLdItem {
  question: string;
  answer: string;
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
  const primaryOffice = siteConfig.offices[0];
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.groupName,
    alternateName: siteConfig.brandName,
    url: siteConfig.canonicalBaseUrl,
    logo: `${siteConfig.canonicalBaseUrl}/icons/icon-512.png`,
    ...(siteConfig.contactEmailHref ? { email: siteConfig.contactEmail } : {}),
    ...(primaryOffice
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress:
              "Suite No. 4, Mezzanine Floor, 7637 King Abdullah Branch Rd, Al Fath",
            addressLocality: "Madinah",
            postalCode: "42312",
            addressCountry: "SA",
          },
        }
      : {}),
  };
}

export function buildBreadcrumbJsonLd(items: readonly BreadcrumbItem[]) {
  const baseUrl = siteConfig.canonicalBaseUrl;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${baseUrl}${item.path}`,
    })),
  };
}

export function buildServiceJsonLd(input: ServiceJsonLdInput) {
  const baseUrl = siteConfig.canonicalBaseUrl;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    areaServed: input.areaServed,
    provider: {
      "@type": "Organization",
      name: siteConfig.brandName,
    },
    url: `${baseUrl}${input.path}`,
  };
}

export function buildFaqJsonLd(items: readonly FaqJsonLdItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
