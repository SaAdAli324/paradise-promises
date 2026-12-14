import type { Metadata } from "next";
import { UnderDevelopmentSection } from "@/components/sections/shared/under-development-section";
import { PageTransition } from "@/components/ui/page-transition";
import { getDepartmentById } from "@/config/departments";
import { siteConfig } from "@/config/site";
import { getThirdUnderDevelopmentContent } from "@/content/third/third-home-content";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Shirka Daman Almaladh (شركة ضمان الملاذ) — Saudi Arabia Corporate Portal",
  description:
    "Official portal of Shirka Daman Almaladh (شركة ضمان الملاذ) in Madinah, Saudi Arabia. Reach our team directly via phone, WhatsApp, or email.",
  canonicalPath: "/shirka-daman-almaladh",
  keywords: [
    "Shirka Daman Almaladh",
    "شركة ضمان الملاذ",
    "Paradise Promises Group",
    "Madinah Saudi Arabia corporate portal",
  ],
});

export default function ThirdUnderDevelopmentPage() {
  const department = getDepartmentById("third");
  const content = getThirdUnderDevelopmentContent();
  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.groupName, path: "/" },
      { name: department.name, path: department.href },
    ]),
    buildServiceJsonLd({
      name: `${department.name} (شركة ضمان الملاذ)`,
      description:
        "Corporate operations and client services by Shirka Daman Almaladh in Madinah, Saudi Arabia.",
      areaServed: siteConfig.marketLabel,
      path: department.href,
    }),
  ]).replace(/</g, "\\u003c");

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <UnderDevelopmentSection department={department} content={content} />
    </PageTransition>
  );
}
