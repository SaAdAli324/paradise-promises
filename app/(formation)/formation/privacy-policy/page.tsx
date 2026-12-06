import type { Metadata } from "next";
import { FormationLegalTemplate } from "@/components/sections/formation/formation-legal-template";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import { privacyPolicyData } from "@/content/formation/contact-legal-content";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy — Paradise Formations",
  description:
    "Privacy policy outlining inquiry data collection, storage, user rights, and contact information for Paradise Formations.",
  canonicalPath: "/formation/privacy-policy",
});

export default function FormationPrivacyPolicyPage() {
  const breadcrumbJson = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.brandName, path: "/" },
      { name: "Paradise Formations", path: "/formation" },
      { name: "Privacy Policy", path: "/formation/privacy-policy" },
    ]),
  ]).replace(/</g, "\\u003c");

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJson }}
      />
      <FormationLegalTemplate doc={privacyPolicyData} />
    </PageTransition>
  );
}
