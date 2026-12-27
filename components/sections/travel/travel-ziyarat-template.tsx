import { CheckCircle2, MapPin } from "lucide-react";
import { TravelFaqBand } from "@/components/sections/travel/travel-faq-band";
import { TravelFinalCtaSection } from "@/components/sections/travel/travel-final-cta-section";
import { TravelPageHero } from "@/components/sections/travel/travel-page-hero";
import { TravelRelatedGrid } from "@/components/sections/travel/travel-related-grid";
import { EditorialMediaFrame } from "@/components/ui/editorial-media-frame";
import { travelCategoryHeroes } from "@/content/travel/category-heroes";
import { travelHomeSections } from "@/content/travel/travel-home-sections";
import type { BreadcrumbLinkItem } from "@/types/common";
import type { TravelRelatedCardItem, TravelZiyaratDetail } from "@/types/travel-pages";

interface TravelZiyaratTemplateProps {
  ziyarat: TravelZiyaratDetail;
  related: readonly TravelRelatedCardItem[];
}

export function TravelZiyaratTemplate({ ziyarat, related }: TravelZiyaratTemplateProps) {
  const breadcrumbs: readonly BreadcrumbLinkItem[] = [
    { label: "Travels & Tours", href: "/travel" },
    { label: "Ziyarat", href: "/travel/ziyarat" },
    { label: ziyarat.title },
  ];

  return (
    <>
      <TravelPageHero
        breadcrumbs={breadcrumbs}
        eyebrow={ziyarat.eyebrow}
        title={ziyarat.title}
        summary={ziyarat.shortSummary}
        whatsappPrefill={ziyarat.whatsappPrefill}
        ctaLabel="Book Ziyarat on WhatsApp"
        backgroundImage={travelCategoryHeroes.ziyaratGuide}
      />

      <section className="bg-card py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-12 px-5 text-start sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <EditorialMediaFrame
              image={ziyarat.image}
              alt={ziyarat.imageAlt}
              placeholderLabel={ziyarat.title}
              aspect="4/3"
              sizes="(max-width: 1023px) 100vw, 42vw"
              priority
            />
            <p className="mt-5 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {ziyarat.overview}
            </p>
          </div>

          <div className="lg:sticky lg:top-28 lg:col-span-7 lg:self-start">
            <span className="font-mono text-xs tracking-[0.16em] text-gold-text uppercase">
              Key Landmarks &amp; Stops
            </span>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-primary sm:text-3xl">
              Places Covered on This Tour
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4">
              {ziyarat.landmarks.map((lm) => (
                <article
                  key={lm.name}
                  className="rounded-[var(--radius-md)] border border-border-gold-soft border-t-2 border-t-gold bg-page p-5"
                >
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold-text" aria-hidden="true" />
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-primary">{lm.name}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-secondary">{lm.note}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border-primary-subtle bg-primary-tint py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-10 px-5 text-start sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <div className="flex items-center gap-3 leading-none">
              <span aria-hidden="true" className="h-px w-8 bg-gold-text" />
              <span className="font-mono text-xs tracking-[0.18em] text-gold-text uppercase">
                Preparation
              </span>
            </div>
            <h2 className="mt-4 font-serif text-2xl font-semibold text-primary sm:text-3xl">
              Planning Notes
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              Practical tips to keep your private Ziyarat unhurried and comfortable for the whole family.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:sticky lg:top-28 lg:col-span-8 lg:self-start">
            {ziyarat.planningNotes.map((note) => (
              <li
                key={note}
                className="flex items-start gap-3 rounded-[var(--radius-md)] border border-border-gold-soft border-t-2 border-t-gold bg-card p-6 text-sm leading-relaxed text-ink shadow-[var(--shadow-card)]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <TravelFaqBand
        eyebrow="Tour Questions"
        heading="Ziyarat Questions"
        summary="Private driver waiting times, elder comfort, and flexible departure slots."
        items={ziyarat.faqs}
        image={ziyarat.image}
        imageAlt={ziyarat.imageAlt}
        surface="card"
      />

      <TravelRelatedGrid eyebrow="More Ziyarat Routes" heading="Explore Other Historic Destinations" items={related} />
      <TravelFinalCtaSection data={travelHomeSections.finalCta} />
    </>
  );
}
