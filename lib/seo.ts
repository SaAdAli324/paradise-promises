import type { Metadata } from "next";
import { getDepartmentContact, siteConfig } from "@/config/site";

interface PageMetadataInput {
  title: string;
  description: string;
  canonicalPath: string;
  keywords?: readonly string[];
  openGraphType?: "website" | "article";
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

export interface ArticleJsonLdInput {
  title: string;
  description: string;
  authorName: string;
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
  keywords,
  openGraphType = "website",
}: PageMetadataInput): Metadata {
  const absoluteUrl = `${siteConfig.canonicalBaseUrl}${canonicalPath}`;

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords: [...keywords] } : {}),
    alternates: {
      canonical: canonicalPath,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title,
      description,
      url: absoluteUrl,
      type: openGraphType,
      locale: "en_US",
      siteName: siteConfig.groupName,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.groupName,
    alternateName: [siteConfig.brandName, "Paradise Formations", "شركة ضمان الملاذ"],
    url: siteConfig.canonicalBaseUrl,
  };
}

export function buildOrganizationJsonLd() {
  const primaryOffice = siteConfig.offices[0];
  const formationContact = getDepartmentContact("formation");
  const primaryPhone = formationContact.phones[0]?.display;
  const socialUrls = formationContact.socials
    .map((social) => social.href)
    .filter((href): href is string => Boolean(href));

  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    name: siteConfig.groupName,
    alternateName: [siteConfig.brandName, "Paradise Formations", "شركة ضمان الملاذ"],
    url: siteConfig.canonicalBaseUrl,
    logo: `${siteConfig.canonicalBaseUrl}/icons/icon-512.png`,
    areaServed: siteConfig.marketLabel,
    ...(siteConfig.contactEmailHref ? { email: siteConfig.contactEmail } : {}),
    ...(primaryPhone ? { telephone: primaryPhone } : {}),
    ...(socialUrls.length > 0 ? { sameAs: socialUrls } : {}),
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
      name: siteConfig.groupName,
      url: baseUrl,
    },
    url: `${baseUrl}${input.path}`,
  };
}

export function buildArticleJsonLd(input: ArticleJsonLdInput) {
  const baseUrl = siteConfig.canonicalBaseUrl;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    author: {
      "@type": "Person",
      name: input.authorName,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.groupName,
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/icons/icon-512.png`,
      },
    },
    mainEntityOfPage: `${baseUrl}${input.path}`,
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
