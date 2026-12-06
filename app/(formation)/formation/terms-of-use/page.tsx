import type { Metadata } from "next";
import { FormationLegalTemplate } from "@/components/sections/formation/formation-legal-template";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import { termsOfUseData } from "@/content/formation/contact-legal-content";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Use — Paradise Formations",
  description:
    "Terms of use, informational disclaimers, intellectual property rights, and contact details for Paradise Formations.",
  canonicalPath: "/formation/terms-of-use",
});

export default function FormationTermsOfUsePage() {
  const breadcrumbJson = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.brandName, path: "/" },
      { name: "Paradise Formations", path: "/formation" },
      { name: "Terms of Use", path: "/formation/terms-of-use" },
    ]),
  ]).replace(/</g, "\\u003c");

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJson }}
      />
      <FormationLegalTemplate doc={termsOfUseData} />
    </PageTransition>
  );
}
