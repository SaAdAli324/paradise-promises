import type { Metadata } from "next";
import { UnderDevelopmentSection } from "@/components/sections/shared/under-development-section";
import { PageTransition } from "@/components/ui/page-transition";
import { getDepartmentById } from "@/config/departments";
import { siteConfig } from "@/config/site";
import { getTravelUnderDevelopmentContent } from "@/content/travel/travel-home-content";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Paradise Promises Travels and Tours — Saudi Arabia & Umrah Travel",
  description:
    "Official portal of Paradise Promises Travels and Tours in Madinah, Saudi Arabia. Contact our travel desk directly by phone or WhatsApp for tours, Umrah, and Saudi travel assistance.",
  canonicalPath: "/travel",
  keywords: [
    "Paradise Promises Travels and Tours",
    "Saudi Arabia travel and tours",
    "Madinah travel agency",
    "Umrah travel services Saudi Arabia",
    "Paradise Promises Group",
  ],
});

export default function TravelUnderDevelopmentPage() {
  const department = getDepartmentById("travel");
  const content = getTravelUnderDevelopmentContent();
  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.groupName, path: "/" },
      { name: department.name, path: department.href },
    ]),
    buildServiceJsonLd({
      name: department.name,
      description:
        "Saudi Arabia travel, tours, and hospitality coordination by Paradise Promises Travels and Tours in Madinah.",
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
