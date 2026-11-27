import type { MetadataRoute } from "next";
import { departmentsConfig } from "@/config/departments";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.canonicalBaseUrl) {
    // TODO: set siteConfig.canonicalBaseUrl once the production domain is confirmed.
    return [];
  }

  const baseUrl = siteConfig.canonicalBaseUrl;

  return [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...departmentsConfig.map((department) => ({
      url: `${baseUrl}${department.href}`,
      changeFrequency: "weekly" as const,
      priority: department.status === "active" ? 0.9 : 0.4,
    })),
  ];
}
