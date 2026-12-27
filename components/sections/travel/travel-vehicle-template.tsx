import { CheckCircle2 } from "lucide-react";
import { TravelFaqBand } from "@/components/sections/travel/travel-faq-band";
import { TravelFinalCtaSection } from "@/components/sections/travel/travel-final-cta-section";
import { TravelPageHero } from "@/components/sections/travel/travel-page-hero";
import { TravelRelatedGrid } from "@/components/sections/travel/travel-related-grid";
import { EditorialMediaFrame } from "@/components/ui/editorial-media-frame";
import { travelCategoryHeroes } from "@/content/travel/category-heroes";
import { travelHomeSections } from "@/content/travel/travel-home-sections";
import type { BreadcrumbLinkItem } from "@/types/common";
import type { TravelRelatedCardItem, TravelVehicleDetail } from "@/types/travel-pages";

interface TravelVehicleTemplateProps {
  vehicle: TravelVehicleDetail;
  related: readonly TravelRelatedCardItem[];
}

export function TravelVehicleTemplate({ vehicle, related }: TravelVehicleTemplateProps) {
  const breadcrumbs: readonly BreadcrumbLinkItem[] = [
    { label: "Travels & Tours", href: "/travel" },
    { label: "Our Fleet", href: "/travel/fleet" },
    { label: vehicle.name },
  ];

  return (
    <>
      <TravelPageHero
        breadcrumbs={breadcrumbs}
        eyebrow={vehicle.category}
        title={vehicle.name}
        summary={vehicle.shortSummary}
        whatsappPrefill={vehicle.whatsappPrefill}
        ctaLabel={`Book ${vehicle.name} on WhatsApp`}
        backgroundImage={travelCategoryHeroes.fleet}
      />

      <section className="bg-card py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-12 px-5 text-start sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="space-y-6 lg:sticky lg:top-28 lg:col-span-6 lg:self-start">
            <EditorialMediaFrame
              image={vehicle.image}
              alt={vehicle.imageAlt}
              placeholderLabel={vehicle.name}
              aspect="4/3"
              sizes="(max-width: 1023px) 100vw, 50vw"
              priority
            />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {vehicle.specs.map((spec) => (
                <div key={spec.label} className="rounded-[var(--radius-sm)] border border-border-gold-soft bg-page p-4">
                  <span className="block font-mono text-[11px] tracking-[0.12em] text-gold-text uppercase">
                    {spec.label}
                  </span>
                  <p className="mt-1 font-serif text-base font-semibold text-primary">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:sticky lg:top-28 lg:col-span-6 lg:self-start">
            <span className="font-mono text-xs tracking-[0.16em] text-gold-text uppercase">Vehicle Overview</span>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-primary sm:text-3xl">{vehicle.tagline}</h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {vehicle.overviewParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ul className="mt-6 space-y-3 border-t border-border-gold-soft pt-6">
              {vehicle.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink sm:text-base">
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
          <h2 className="font-serif text-2xl font-semibold text-primary sm:text-3xl">Cabin &amp; Highway Features</h2>
          <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {vehicle.cabinFeatures.map((feat) => (
              <li key={feat} className="flex items-start gap-3 rounded-[var(--radius-md)] border border-border-gold-soft bg-card p-5 text-sm text-ink shadow-[var(--shadow-card)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-text" aria-hidden="true" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-border-primary-subtle bg-primary-tint py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-5 text-start sm:px-8 lg:grid-cols-2 lg:px-12">
          <div className="rounded-[var(--radius-md)] border-t-[3px] border-t-gold bg-card p-7 shadow-[var(--shadow-card)]">
            <h2 className="font-serif text-2xl font-semibold text-primary">Recommended Routes</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
              {vehicle.recommendedRoutes.map((route) => (
                <li key={route} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-text" aria-hidden="true" />
                  <span>{route}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[var(--radius-md)] border-t-[3px] border-t-gold bg-card p-7 shadow-[var(--shadow-card)]">
            <h2 className="font-serif text-2xl font-semibold text-primary">Chauffeur &amp; Booking Standards</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
              {vehicle.chauffeurStandards.map((std) => (
                <li key={std} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-text" aria-hidden="true" />
                  <span>{std}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <TravelFaqBand
        eyebrow="Vehicle Questions"
        heading="Frequently Asked"
        summary="Sizing, luggage fit, and complete Umrah round-trip options for this vehicle."
        items={vehicle.faqs}
        image={vehicle.image}
        imageAlt={vehicle.imageAlt}
        surface="card"
      />

      <TravelRelatedGrid eyebrow="Other Fleet Options" heading="Compare Similar Vehicles" items={related} />
      <TravelFinalCtaSection data={travelHomeSections.finalCta} />
    </>
  );
}
