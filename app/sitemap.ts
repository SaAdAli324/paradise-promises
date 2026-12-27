import type { MetadataRoute } from "next";
import { departmentsConfig } from "@/config/departments";
import { siteConfig } from "@/config/site";
import { getAllBlogSlugs } from "@/content/formation/blog-data";
import { getAllFormationLicenseSlugs } from "@/content/formation/licenses-data";
import { getAllFormationServiceSlugs } from "@/content/formation/services-data";
import { getAllTravelAboutSlugs } from "@/content/travel/about-data";
import { getAllTravelVehicleSlugs } from "@/content/travel/fleet-data";
import { getAllTravelGuideSlugs } from "@/content/travel/guide-data";
import { getAllTravelServiceSlugs } from "@/content/travel/services-data";
import { getAllTravelZiyaratSlugs } from "@/content/travel/ziyarat-data";

const FORMATION_STATIC_PATHS = [
  "/formation/about",
  "/formation/services",
  "/formation/licenses",
  "/formation/pricing",
  "/formation/packages",
  "/formation/contact",
  "/formation/clients",
  "/formation/gallery",
  "/formation/blog",
  "/formation/privacy-policy",
  "/formation/terms-of-use",
] as const;

const TRAVEL_STATIC_PATHS = [
  "/travel/services",
  "/travel/routes",
  "/travel/round-trips",
  "/travel/cities",
  "/travel/fleet",
  "/travel/ziyarat",
  "/travel/about",
  "/travel/partners",
  "/travel/partners/terms",
  "/travel/reviews",
  "/travel/faq",
  "/travel/privacy-policy",
  "/travel/refund-policy",
  "/travel/contact",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.canonicalBaseUrl;
  const lastModified = new Date("2026-12-26");

  return [
    { url: baseUrl, lastModified, changeFrequency: "weekly", priority: 1 },
    ...departmentsConfig.map((department) => ({
      url: `${baseUrl}${department.href}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: department.status === "active" ? 0.95 : 0.8,
    })),
    ...FORMATION_STATIC_PATHS.map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...getAllFormationServiceSlugs().map((slug) => ({
      url: `${baseUrl}/formation/services/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...getAllFormationLicenseSlugs().map((slug) => ({
      url: `${baseUrl}/formation/licenses/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...getAllBlogSlugs().map((slug) => ({
      url: `${baseUrl}/formation/blog/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...TRAVEL_STATIC_PATHS.map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...getAllTravelServiceSlugs().map((slug) => ({
      url: `${baseUrl}/travel/services/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...getAllTravelVehicleSlugs().map((slug) => ({
      url: `${baseUrl}/travel/fleet/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...getAllTravelZiyaratSlugs().map((slug) => ({
      url: `${baseUrl}/travel/ziyarat/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...getAllTravelGuideSlugs().map((slug) => ({
      url: `${baseUrl}/travel/guide/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...getAllTravelAboutSlugs().map((slug) => ({
      url: `${baseUrl}/travel/about/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
