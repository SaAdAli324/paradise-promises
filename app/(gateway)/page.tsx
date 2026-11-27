import type { Metadata } from "next";
import { GatewayPortalSection } from "@/components/sections/gateway/gateway-portal-section";
import { PageTransition } from "@/components/ui/page-transition";
import { getGatewayContent } from "@/content/gateway/gateway-content";
import { buildOrganizationJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Paradise Promises — Corporate Department Gateway",
  description:
    "Access Paradise Formations, Paradise Promises Travels and Tours, and Shirka Daman Almaladh from one unified corporate portal.",
  canonicalPath: "/",
});

export default function GatewayPage() {
  const content = getGatewayContent();
  const organizationJsonLd = JSON.stringify(buildOrganizationJsonLd()).replace(
    /</g,
    "\\u003c"
  );

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: organizationJsonLd }}
      />
      <GatewayPortalSection content={content} />
    </PageTransition>
  );
}
