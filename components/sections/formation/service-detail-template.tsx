import { CheckCircle2 } from "lucide-react";
import { FormationFaqBand } from "@/components/sections/formation/formation-faq-band";
import { FormationFinalCtaSection } from "@/components/sections/formation/formation-final-cta-section";
import { FormationPageHero } from "@/components/sections/formation/formation-page-hero";
import { FormationRelatedCardsSection } from "@/components/sections/formation/formation-related-cards-section";
import { FormationSectionHeader } from "@/components/sections/formation/formation-section-header";
import { ServiceDetailProcessSection } from "@/components/sections/formation/service-detail-process-section";
import { CornerDotWave } from "@/components/ui/corner-dot-wave";
import { getFormationInnerFinalCta } from "@/content/formation/formation-shared-cta";
import { getFormationIcon } from "@/lib/formation-icons";
import type { FormationServiceDetail } from "@/types/formation-pages";

interface ServiceDetailTemplateProps {
  service: FormationServiceDetail;
  relatedServices: readonly FormationServiceDetail[];
}

/** Shared 10-section page template driven by all 16 Formation service routes. */
export function ServiceDetailTemplate({
  service,
  relatedServices,
}: ServiceDetailTemplateProps) {
  const finalCta = getFormationInnerFinalCta();

  return (
    <>
      <FormationPageHero
        breadcrumbs={[
          { label: "Home", href: "/formation" },
          { label: "Services", href: "/formation/services" },
          { label: service.title },
        ]}
        hero={{
          eyebrow: "Formation Service",
          title: service.title,
          summary: service.shortSummary,
          ctaLabel: "Book a consultation",
          ctaHref: "/formation/contact",
          whatsappPrefill: `Hello Paradise Promises, I would like information about ${service.title}.`,
        }}
      />

      <section aria-labelledby="service-overview-heading" className="bg-card py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <div data-reveal="up" className="text-start lg:col-span-6">
            <div className="inline-flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold-text" />
              <p className="text-[11px] font-semibold tracking-[0.24em] text-gold-text uppercase">
                What This Service Is
              </p>
            </div>
            <h2 id="service-overview-heading" className="mt-5 font-serif text-3xl font-semibold tracking-[-0.02em] text-primary sm:text-4xl">
              Scope and purpose in Saudi operations
            </h2>
            <p className="mt-5 text-base leading-[1.75] text-ink-secondary sm:text-lg">{service.whatItIs}</p>
          </div>

          <div
            data-reveal="up"
            data-reveal-delay="1"
            className="rounded-[var(--radius-sm)] border border-border-subtle border-s-2 border-s-gold bg-page p-8 text-start lg:col-span-6"
          >
            <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">Who Needs It</p>
            <ul className="mt-5 flex flex-col gap-4">
              {service.whoNeedsIt.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-text" strokeWidth={1.7} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="service-included-heading"
        className="relative overflow-clip border-y border-border-strong/50 bg-subtle py-20 lg:py-28"
      >
        <CornerDotWave position="top-start" />
        <CornerDotWave position="bottom-end" />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8">
          <FormationSectionHeader
            id="service-included-heading"
            eyebrow="What Is Included"
            heading="Core deliverables under this service"
          />

          <div className="mt-12 grid auto-rows-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {service.whatsIncluded.map((point, index) => {
              const Icon = point.icon ? getFormationIcon(point.icon) : null;
              return (
                <article
                  key={point.title}
                  data-reveal="up"
                  data-reveal-delay={String(Math.min(index, 3))}
                  className="flex h-full flex-col justify-between rounded-[var(--radius-sm)] border border-border-strong/60 border-t-[3px] border-t-gold bg-card p-7 text-start shadow-[var(--shadow-card)]"
                >
                  <div>
                    {Icon ? <Icon className="h-7 w-7 text-gold-text" strokeWidth={1.65} aria-hidden="true" /> : null}
                    <h3 className="mt-5 font-serif text-xl font-semibold text-primary">{point.title}</h3>
                    {point.description ? (
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">{point.description}</p>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ServiceDetailProcessSection
        steps={service.steps}
        documentsRequired={service.documentsRequired}
        timeAndCost={service.timeAndCost}
      />

      <FormationFaqBand
        headingId="service-faq-heading"
        heading={`Common questions on ${service.title}`}
        items={service.faqs}
        surface="subtle"
      />

      <FormationRelatedCardsSection
        id="related-services-heading"
        eyebrow="Related Services"
        heading="Adjacent support you may also need"
        ctaLabel="View all 16 services"
        ctaHref="/formation/services"
        items={relatedServices.map((rel) => ({
          slug: rel.slug,
          href: `/formation/services/${rel.slug}`,
          title: rel.title,
          description: rel.shortSummary,
          icon: rel.icon,
        }))}
      />

      <FormationFinalCtaSection data={finalCta} />
    </>
  );
}
