import type { Metadata } from "next";
import { TravelLegalTemplate } from "@/components/sections/travel/travel-legal-template";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import { travelPartnerTermsDoc } from "@/content/travel/partners-and-legal-data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Partner Terms & Conditions — Paradise Promises Travels & Tours",
  description:
    "B2B agency transport allocation terms and confirmation guidelines for Paradise Promises Travels & Tours.",
  canonicalPath: "/travel/partners/terms",
});

export default function TravelPartnerTermsPage() {
  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.groupName, path: "/" },
      { name: "Travels & Tours", path: "/travel" },
      { name: "Partners", path: "/travel/partners" },
      { name: "Terms & Conditions", path: "/travel/partners/terms" },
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
          { label: "Partners", href: "/travel/partners" },
          { label: "Terms & Conditions" },
        ]}
        document={travelPartnerTermsDoc}
      />
    </PageTransition>
  );
}
