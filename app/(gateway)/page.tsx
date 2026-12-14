import type { Metadata } from "next";
import { GatewayPortalSection } from "@/components/sections/gateway/gateway-portal-section";
import { PageTransition } from "@/components/ui/page-transition";
import { getGatewayContent } from "@/content/gateway/gateway-content";
import {
  buildOrganizationJsonLd,
  buildPageMetadata,
  buildWebSiteJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Paradise Promises Group — Saudi Company Formation, Travel & Corporate Portal",
  description:
    "Official portal of Paradise Promises Group in Saudi Arabia: Paradise Formations (MISA licensing & company setup), Paradise Promises Travels and Tours, and Shirka Daman Almaladh (شركة ضمان الملاذ).",
  canonicalPath: "/",
  keywords: [
    "Paradise Promises Group",
    "Paradise Formations",
    "Paradise Promises Travels and Tours",
    "Shirka Daman Almaladh",
    "شركة ضمان الملاذ",
    "company formation Saudi Arabia",
    "MISA license Saudi Arabia",
  ],
});

export default function GatewayPage() {
  const content = getGatewayContent();
  const structuredData = JSON.stringify([
    buildWebSiteJsonLd(),
    buildOrganizationJsonLd(),
  ]).replace(/</g, "\\u003c");

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <GatewayPortalSection content={content} />
    </PageTransition>
  );
}
