import type { Metadata } from "next";
import { FormationWelcomeSection } from "@/components/sections/formation/formation-welcome-section";
import { PageTransition } from "@/components/ui/page-transition";
import { getDepartmentById } from "@/config/departments";
import { siteConfig } from "@/config/site";
import { getFormationHomeContent } from "@/content/formation/formation-home-content";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Paradise Formations — Saudi Arabia Company Formation",
  description:
    "Saudi Arabia company formation division of Paradise Promises for Pakistani and international business owners.",
  canonicalPath: "/formation",
});

export default function FormationHomePage() {
  const department = getDepartmentById("formation");
  const content = getFormationHomeContent();
  const breadcrumbJsonLd = JSON.stringify(
    buildBreadcrumbJsonLd([
      { name: siteConfig.brandName, path: "/" },
      { name: department.name, path: department.href },
    ])
  ).replace(/</g, "\\u003c");

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />
      <FormationWelcomeSection department={department} content={content} />
    </PageTransition>
  );
}
