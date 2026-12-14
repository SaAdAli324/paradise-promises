import type { Metadata } from "next";
import { FormationContactDetails } from "@/components/sections/formation/formation-contact-details";
import { FormationContactForm } from "@/components/sections/formation/formation-contact-form";
import { FormationFaqBand } from "@/components/sections/formation/formation-faq-band";
import { FormationPageHero } from "@/components/sections/formation/formation-page-hero";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import { contactPageData } from "@/content/formation/contact-legal-content";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Paradise Formations — Madinah Saudi Business Setup Desk",
  description:
    "Book a Saudi company formation consultation or contact our Madinah office (+966 59 829 3578) by phone, WhatsApp, or email for MISA licensing and CR registration guidance.",
  canonicalPath: "/formation/contact",
  keywords: [
    "contact Paradise Formations",
    "Saudi company formation consultation",
    "Madinah business setup office",
    "MISA license advisor Saudi Arabia",
  ],
});

export default function FormationContactPage() {
  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.brandName, path: "/" },
      { name: "Paradise Formations", path: "/formation" },
      { name: "Contact Us", path: "/formation/contact" },
    ]),
    buildFaqJsonLd(contactPageData.faqs),
  ]).replace(/</g, "\\u003c");

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <FormationPageHero
        hero={contactPageData.hero}
        breadcrumbs={[
          { label: "Home", href: "/formation" },
          { label: "Contact Us" },
        ]}
      />

      <section aria-label="Contact inquiry form and office details" className="bg-subtle py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <FormationContactForm
              heading={contactPageData.formHeading}
              intro={contactPageData.formIntro}
              serviceOptions={contactPageData.serviceOptions}
            />
          </div>
          <div className="lg:col-span-5">
            <FormationContactDetails
              workingHoursLabel={contactPageData.workingHoursLabel}
              workingHoursValue={contactPageData.workingHoursValue}
            />
          </div>
        </div>
      </section>

      <FormationFaqBand
        headingId="contact-faq-heading"
        heading="Questions before contacting us"
        items={contactPageData.faqs}
        surface="card"
      />
    </PageTransition>
  );
}
