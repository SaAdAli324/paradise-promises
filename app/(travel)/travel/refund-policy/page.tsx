import type { Metadata } from "next";
import { TravelLegalTemplate } from "@/components/sections/travel/travel-legal-template";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import { travelRefundPolicyDoc } from "@/content/travel/partners-and-legal-data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Refund & Cancellation Policy — Paradise Promises Travels & Tours",
  description:
    "Flight schedule updates, cancellation notice, and refund policy for Paradise Promises Travels & Tours.",
  canonicalPath: "/travel/refund-policy",
});

export default function TravelRefundPolicyPage() {
  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.groupName, path: "/" },
      { name: "Travels & Tours", path: "/travel" },
      { name: "Refund Policy", path: "/travel/refund-policy" },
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
          { label: "Refund Policy" },
        ]}
        document={travelRefundPolicyDoc}
      />
    </PageTransition>
  );
}
