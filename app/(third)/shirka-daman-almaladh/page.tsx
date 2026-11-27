import type { Metadata } from "next";
import { UnderDevelopmentSection } from "@/components/sections/shared/under-development-section";
import { PageTransition } from "@/components/ui/page-transition";
import { getDepartmentById } from "@/config/departments";
import { siteConfig } from "@/config/site";
import { getThirdUnderDevelopmentContent } from "@/content/third/third-home-content";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Shirka Daman Almaladh — Under Development",
  description: "Shirka Daman Almaladh portal is currently under development.",
  canonicalPath: "/shirka-daman-almaladh",
});

export default function ThirdUnderDevelopmentPage() {
  const department = getDepartmentById("third");
  const content = getThirdUnderDevelopmentContent();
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
