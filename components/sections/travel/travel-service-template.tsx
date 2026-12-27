import { CheckCircle2 } from "lucide-react";
import { TravelFaqBand } from "@/components/sections/travel/travel-faq-band";
import { TravelFinalCtaSection } from "@/components/sections/travel/travel-final-cta-section";
import { TravelIcon } from "@/components/sections/travel/travel-icon";
import { TravelPageHero } from "@/components/sections/travel/travel-page-hero";
import { TravelRelatedGrid } from "@/components/sections/travel/travel-related-grid";
import { travelCategoryHeroes } from "@/content/travel/category-heroes";
import { travelHomeSections } from "@/content/travel/travel-home-sections";
import type { BreadcrumbLinkItem } from "@/types/common";
import type { TravelRelatedCardItem, TravelServiceDetail } from "@/types/travel-pages";

interface TravelServiceTemplateProps {
  service: TravelServiceDetail;
  related: readonly TravelRelatedCardItem[];
}

export function TravelServiceTemplate({ service, related }: TravelServiceTemplateProps) {
  const breadcrumbs: readonly BreadcrumbLinkItem[] = [
    { label: "Travels & Tours", href: "/travel" },
    { label: "Services", href: "/travel/services" },
    { label: service.title },
  ];

  return (
    <>
      <TravelPageHero
        breadcrumbs={breadcrumbs}
        eyebrow={service.eyebrow}
        title={service.title}
        summary={service.shortSummary}
        whatsappPrefill={service.whatsappPrefill}
        backgroundImage={travelCategoryHeroes.services}
      />

      <section className="bg-card py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-12 px-5 text-start sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:sticky lg:top-28 lg:col-span-7 lg:self-start">
            <TravelIcon name={service.icon} className="h-8 w-8 text-gold-text" strokeWidth={1.6} />
            <h2 className="mt-4 font-serif text-2xl font-semibold text-primary sm:text-3xl">
              {service.overviewHeading}
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {service.overviewParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="rounded-[var(--radius-md)] border border-border-gold-soft border-t-[3px] border-t-gold bg-page p-7 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <h3 className="font-mono text-xs tracking-[0.16em] text-gold-text uppercase">Ideal For</h3>
            <ul className="mt-4 space-y-3">
              {service.idealFor.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-border-gold-soft bg-page py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 text-start sm:px-8 lg:px-12">
          <h2 className="font-serif text-2xl font-semibold text-primary sm:text-3xl">What Is Included</h2>
          <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {service.includedItems.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-[var(--radius-md)] border border-border-gold-soft bg-card p-5 text-sm text-ink shadow-[var(--shadow-card)]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-text" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-surface="dark" className="bg-primary py-16 text-on-primary lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 text-start sm:px-8 lg:px-12">
          <h2 className="font-serif text-2xl font-semibold sm:text-3xl">How Booking Works</h2>
          <ol className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {service.steps.map((step) => (
              <li
                key={step.number}
                className="rounded-[var(--radius-md)] border border-gold/30 bg-primary-deep/75 p-6"
              >
                <span className="font-serif text-3xl font-semibold text-gold-bright">{step.number}</span>
                <h3 className="mt-3 font-serif text-xl font-semibold text-on-primary">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-on-primary-secondary">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <TravelFaqBand
        eyebrow="Questions"
        heading="Frequently Asked"
        summary="Direct answers on timing, private vehicle sizing, and itinerary flexibility."
        items={service.faqs}
        image={service.image}
        imageAlt={service.imageAlt}
        surface="card"
      />

      <TravelRelatedGrid eyebrow="Related Services" heading="Explore Other Ground Transport Options" items={related} />
      <TravelFinalCtaSection data={travelHomeSections.finalCta} />
    </>
  );
}
