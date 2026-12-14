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
  const baseUrl = siteConfig.canonicalBaseUrl;
  const lastModified = new Date("2026-12-14");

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
  ];
}
