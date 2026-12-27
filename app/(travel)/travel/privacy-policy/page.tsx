import type { Metadata } from "next";
import { TravelLegalTemplate } from "@/components/sections/travel/travel-legal-template";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import { travelPrivacyPolicyDoc } from "@/content/travel/partners-and-legal-data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy — Paradise Promises Travels & Tours",
  description:
    "How Paradise Promises Travels & Tours handles traveler booking inquiries and contact information.",
  canonicalPath: "/travel/privacy-policy",
});

export default function TravelPrivacyPolicyPage() {
  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.groupName, path: "/" },
      { name: "Travels & Tours", path: "/travel" },
      { name: "Privacy Policy", path: "/travel/privacy-policy" },
    ]),
  ]).replace(/</g, "\\u003c");

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <TravelLegalTemplate
        breadcrumbs={[
          { label: "Travels & Tours", href: "/travel" },
          { label: "Privacy Policy" },
        ]}
        document={travelPrivacyPolicyDoc}
      />
    </PageTransition>
  );
}
