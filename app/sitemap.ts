import type { MetadataRoute } from "next";
import { departmentsConfig } from "@/config/departments";
import { siteConfig } from "@/config/site";
import { getAllBlogSlugs } from "@/content/formation/blog-data";
import { getAllFormationLicenseSlugs } from "@/content/formation/licenses-data";
import { getAllFormationServiceSlugs } from "@/content/formation/services-data";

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

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.canonicalBaseUrl) {
    // TODO: set siteConfig.canonicalBaseUrl once the production domain is confirmed.
    return [];
  }

  const baseUrl = siteConfig.canonicalBaseUrl;

  return [
    { url: baseUrl, changeFrequency: "weekly", priority: 1 },
    ...departmentsConfig.map((department) => ({
      url: `${baseUrl}${department.href}`,
      changeFrequency: "weekly" as const,
      priority: department.status === "active" ? 0.9 : 0.4,
    })),
    ...FORMATION_STATIC_PATHS.map((path) => ({
      url: `${baseUrl}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...getAllFormationServiceSlugs().map((slug) => ({
      url: `${baseUrl}/formation/services/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...getAllFormationLicenseSlugs().map((slug) => ({
      url: `${baseUrl}/formation/licenses/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...getAllBlogSlugs().map((slug) => ({
      url: `${baseUrl}/formation/blog/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
