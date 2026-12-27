import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Sun } from "lucide-react";
import { TravelCurrencyWidget } from "@/components/sections/travel/travel-currency-widget";
import { TravelFaqBand } from "@/components/sections/travel/travel-faq-band";
import { TravelFinalCtaSection } from "@/components/sections/travel/travel-final-cta-section";
import { TravelHijriWidget } from "@/components/sections/travel/travel-hijri-widget";
import { TravelKsaClockWidget } from "@/components/sections/travel/travel-ksa-clock-widget";
import { TravelPageHero } from "@/components/sections/travel/travel-page-hero";
import { TravelQiblaWidget } from "@/components/sections/travel/travel-qibla-widget";
import { EditorialMediaFrame } from "@/components/ui/editorial-media-frame";
import { travelCategoryHeroes } from "@/content/travel/category-heroes";
import { getAllTravelGuides } from "@/content/travel/guide-data";
import { travelHomeSections } from "@/content/travel/travel-home-sections";
import type { BreadcrumbLinkItem } from "@/types/common";
import type { TravelGuideDetail } from "@/types/travel-pages";

interface TravelGuideTemplateProps {
  guide: TravelGuideDetail;
}

export function TravelGuideTemplate({ guide }: TravelGuideTemplateProps) {
  const otherGuides = getAllTravelGuides().filter((g) => g.slug !== guide.slug);
  const breadcrumbs: readonly BreadcrumbLinkItem[] = [
    { label: "Travels & Tours", href: "/travel" },
    { label: "Pilgrim Guide" },
    { label: guide.title },
  ];

  return (
    <>
      <TravelPageHero
        breadcrumbs={breadcrumbs}
        eyebrow={guide.eyebrow}
        title={guide.title}
        summary={guide.shortSummary}
        whatsappPrefill={guide.whatsappPrefill}
        backgroundImage={travelCategoryHeroes.ziyaratGuide}
      />

      <section className="bg-page py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-10 px-5 text-start sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
          <div className="lg:sticky lg:top-28 lg:col-span-7 lg:self-start">
            {guide.widgetKind === "clock" ? <TravelKsaClockWidget /> : null}
            {guide.widgetKind === "hijri" ? <TravelHijriWidget /> : null}
            {guide.widgetKind === "qibla" ? <TravelQiblaWidget /> : null}
            {guide.widgetKind === "currency" ? <TravelCurrencyWidget /> : null}

            {guide.widgetKind === "duas" && guide.duas ? (
              <div className="space-y-6">
                {guide.duas.map((dua) => (
                  <article
                    key={dua.title}
                    className="rounded-[var(--radius-md)] border border-border-gold-soft border-t-[3px] border-t-gold bg-card p-6 shadow-[var(--shadow-card)] sm:p-7"
                  >
                    <span className="font-mono text-[11px] tracking-[0.14em] text-gold-text uppercase">
                      {dua.occasion}
                    </span>
                    <h2 className="mt-1.5 font-serif text-xl font-semibold text-primary">
                      {dua.title}
                    </h2>
                    <p dir="rtl" className="mt-4 text-start font-serif text-2xl leading-loose text-ink">
                      {dua.arabic}
                    </p>
                    <p className="mt-3 text-sm font-medium italic text-primary">
                      {dua.transliteration}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {dua.translation}
                    </p>
                  </article>
                ))}
              </div>
            ) : null}

            {guide.widgetKind === "weather" ? (
              <div className="rounded-[var(--radius-md)] border border-border-gold-soft border-t-[3px] border-t-gold bg-card p-7 shadow-[var(--shadow-card)]">
                <div className="flex items-center gap-2 text-gold-text">
                  <Sun className="h-5 w-5" aria-hidden="true" />
                  <span className="font-mono text-xs tracking-[0.16em] uppercase">
                    Saudi Seasonal Climate Notes
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  Pack light, breathable layers for daytime sun and an extra shawl or jacket for Madinah winter evenings, Taif mountains, and air-conditioned coaches.
                </p>
              </div>
            ) : null}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <EditorialMediaFrame
              image={guide.image}
              alt={guide.imageAlt}
              placeholderLabel={guide.title}
              aspect="4/3"
              sizes="(max-width: 1023px) 100vw, 42vw"
            />
            <div className="rounded-[var(--radius-md)] border border-border-gold-soft border-t-[3px] border-t-gold bg-card p-7 shadow-[var(--shadow-card)]">
              <h2 className="font-serif text-2xl font-semibold text-primary">
                {guide.guidanceHeading}
              </h2>
              <ul className="mt-4 space-y-3">
                {guide.guidancePoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-sm text-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {guide.faqs.length > 0 ? (
        <TravelFaqBand
          eyebrow="Pilgrim Utility Notes"
          heading="Quick Answers"
          summary="Practical travel guidance paired with our Madinah dispatch team."
          items={guide.faqs}
          image={guide.image}
          imageAlt={guide.imageAlt}
          surface="card"
        />
      ) : null}

      <section className="border-t border-border-primary-subtle bg-primary-tint py-16">
        <div className="mx-auto max-w-[1440px] px-5 text-start sm:px-8 lg:px-12">
          <h2 className="font-serif text-2xl font-semibold text-primary">More Pilgrim Utilities</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {otherGuides.map((item) => (
              <Link
                key={item.slug}
                href={`/travel/guide/${item.slug}`}
                prefetch={false}
                className="group flex items-center justify-between rounded-[var(--radius-md)] border border-border-gold-soft bg-card p-4 text-sm font-semibold text-primary shadow-[var(--shadow-card)] transition-colors hover:bg-primary hover:text-on-primary"
              >
                <span>{item.title}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <TravelFinalCtaSection data={travelHomeSections.finalCta} />
    </>
  );
}
