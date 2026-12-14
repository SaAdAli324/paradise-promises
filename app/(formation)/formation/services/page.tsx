import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FormationDirectoryGrid } from "@/components/sections/formation/formation-directory-grid";
import { FormationFaqBand } from "@/components/sections/formation/formation-faq-band";
import { FormationFinalCtaSection } from "@/components/sections/formation/formation-final-cta-section";
import { FormationPageHero } from "@/components/sections/formation/formation-page-hero";
import { FormationProcessSection } from "@/components/sections/formation/formation-process-section";
import { FormationSectionHeader } from "@/components/sections/formation/formation-section-header";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import {
  getFormationInnerFinalCta,
  getFormationProcessSteps,
} from "@/content/formation/formation-shared-cta";
import {
  getAllFormationServices,
  servicesOverviewData,
} from "@/content/formation/services-data";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Saudi Business Setup & Corporate Services — Paradise Formations",
  description:
    "Explore all sixteen Saudi company formation services: LLC incorporation, MISA & CR registration, Transport, Real Estate, Balady, Travel & Tour, PRO, HR, payroll, banking, and corporate compliance.",
  canonicalPath: "/formation/services",
  keywords: [
    "Saudi company formation services",
    "business setup services Saudi Arabia",
    "LLC formation Saudi Arabia",
    "PRO services Saudi Arabia",
    "Balady license Saudi Arabia",
    "Saudi corporate bank account opening",
    "Transport license Saudi Arabia",
  ],
});

export default function FormationServicesPage() {
  const services = getAllFormationServices();
  const processData = getFormationProcessSteps();
  const finalCta = getFormationInnerFinalCta();

  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.brandName, path: "/" },
      { name: "Paradise Formations", path: "/formation" },
      { name: "Services", path: "/formation/services" },
    ]),
    buildFaqJsonLd(servicesOverviewData.faqs),
  ]).replace(/</g, "\\u003c");

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <FormationPageHero
        hero={servicesOverviewData.hero}
        breadcrumbs={[
          { label: "Home", href: "/formation" },
          { label: "Services" },
        ]}
      />

      <section aria-labelledby="services-intro-heading" className="border-b border-border-subtle bg-subtle py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <FormationSectionHeader
            id="services-intro-heading"
            eyebrow={servicesOverviewData.intro.eyebrow}
            heading={servicesOverviewData.intro.heading}
          />
          <div className="mt-6 grid max-w-4xl grid-cols-1 gap-6 text-start text-base leading-relaxed text-ink-secondary md:grid-cols-2">
            {servicesOverviewData.intro.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <FormationDirectoryGrid
        id="all-services-grid-heading"
        eyebrow="Complete Directory"
        heading="Sixteen services across every stage"
        items={services.map((service) => ({
          slug: service.slug,
          href: `/formation/services/${service.slug}`,
          title: service.title,
          description: service.shortSummary,
          icon: service.icon,
          featured: service.featured,
        }))}
        ctaLabel="View service details"
      />

      <section aria-labelledby="services-help-heading" className="border-t border-border-primary-subtle bg-primary-tint py-16 lg:py-20">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-5 text-start sm:px-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">
              {servicesOverviewData.helpBlock.eyebrow}
            </p>
            <h2 id="services-help-heading" className="mt-3 font-serif text-2xl font-semibold text-primary sm:text-3xl">
              {servicesOverviewData.helpBlock.heading}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {servicesOverviewData.helpBlock.description}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={servicesOverviewData.helpBlock.ctaHref}
              className="group inline-flex min-h-12 items-center gap-2 rounded-[var(--radius-xs)] bg-primary px-6 py-3 text-xs font-semibold tracking-[0.15em] text-on-primary uppercase hover:bg-primary-hover"
            >
              <span>{servicesOverviewData.helpBlock.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={servicesOverviewData.helpBlock.secondaryHref}
              className="border-b-2 border-primary pb-1 text-xs font-semibold tracking-[0.15em] text-primary uppercase hover:border-gold-text hover:text-gold-text"
            >
              {servicesOverviewData.helpBlock.secondaryLabel}
            </Link>
          </div>
        </div>
      </section>

      <FormationProcessSection data={processData} />
      <FormationFaqBand
        headingId="services-overview-faq-heading"
        items={servicesOverviewData.faqs}
        surface="subtle"
      />
      <FormationFinalCtaSection data={finalCta} />
    </PageTransition>
  );
}
