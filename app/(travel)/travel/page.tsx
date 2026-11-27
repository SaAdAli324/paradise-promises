import type { Metadata } from "next";
import { UnderDevelopmentSection } from "@/components/sections/shared/under-development-section";
import { PageTransition } from "@/components/ui/page-transition";
import { getDepartmentById } from "@/config/departments";
import { siteConfig } from "@/config/site";
import { getTravelUnderDevelopmentContent } from "@/content/travel/travel-home-content";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Paradise Promises Travels and Tours — Under Development",
  description:
    "Paradise Promises Travels and Tours portal is currently under development.",
  canonicalPath: "/travel",
});

export default function TravelUnderDevelopmentPage() {
  const department = getDepartmentById("travel");
  const content = getTravelUnderDevelopmentContent();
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
      <UnderDevelopmentSection department={department} content={content} />
    </PageTransition>
  );
}
