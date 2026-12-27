import { CheckCircle2 } from "lucide-react";
import { TravelFaqBand } from "@/components/sections/travel/travel-faq-band";
import { TravelFinalCtaSection } from "@/components/sections/travel/travel-final-cta-section";
import { TravelPageHero } from "@/components/sections/travel/travel-page-hero";
import { TravelRelatedGrid } from "@/components/sections/travel/travel-related-grid";
import { TravelTeamGrid } from "@/components/sections/travel/travel-team-grid";
import { EditorialMediaFrame } from "@/components/ui/editorial-media-frame";
import { groupOfficeMedia } from "@/content/shared/group-team-data";
import { travelCategoryHeroes } from "@/content/travel/category-heroes";
import { travelHomeSections } from "@/content/travel/travel-home-sections";
import type { BreadcrumbLinkItem } from "@/types/common";
import type { TravelAboutSubpage, TravelRelatedCardItem } from "@/types/travel-pages";

interface TravelAboutSubpageTemplateProps {
  page: TravelAboutSubpage;
  related: readonly TravelRelatedCardItem[];
}

export function TravelAboutSubpageTemplate({
  page,
  related,
}: TravelAboutSubpageTemplateProps) {
  const breadcrumbs: readonly BreadcrumbLinkItem[] = [
    { label: "Travels & Tours", href: "/travel" },
    { label: "About Us", href: "/travel/about" },
    { label: page.title },
  ];

  return (
    <>
      <TravelPageHero
        breadcrumbs={breadcrumbs}
        eyebrow={page.eyebrow}
        title={page.title}
        summary={page.shortSummary}
        whatsappPrefill={page.whatsappPrefill}
        backgroundImage={travelCategoryHeroes.about}
      />

      <section className="bg-card py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-12 px-5 text-start sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="space-y-10 lg:sticky lg:top-28 lg:col-span-7 lg:self-start">
            {page.sections.map((section) => (
              <article key={section.heading}>
                <h2 className="font-serif text-2xl font-semibold text-primary sm:text-3xl">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}

            {page.signature ? (
              <div className="border-t border-border-gold-soft pt-6">
                <p className="font-serif text-xl font-semibold text-primary">
                  {page.signature.name}
                </p>
                <p className="mt-1 font-mono text-xs tracking-[0.12em] text-gold-text uppercase">
                  {page.signature.role}
                </p>
              </div>
            ) : null}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <EditorialMediaFrame
              image={page.image}
              alt={page.imageAlt}
              placeholderLabel={page.title}
              aspect={page.imageAspect ?? "4/3"}
              objectPosition={page.imageObjectPosition ?? "center"}
              sizes="(max-width: 1023px) 100vw, 40vw"
              priority
            />

            <div className="rounded-[var(--radius-md)] border border-border-gold-soft border-t-[3px] border-t-gold bg-page p-7">
              <h3 className="font-mono text-xs tracking-[0.16em] text-gold-text uppercase">
                Key Standards
              </h3>
              <ul className="mt-4 space-y-3">
                {page.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-y border-border-primary-subtle bg-primary-tint py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 text-start sm:px-8 lg:px-12">
          <h2 className="mb-8 font-serif text-2xl font-semibold text-primary sm:text-3xl">
            {page.pillarsHeading}
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {page.pillars.map((pillar) => (
              <article
                key={pillar.title}
                className="rounded-[var(--radius-md)] border border-border-gold-soft border-t-[3px] border-t-gold bg-card p-6 shadow-[var(--shadow-card)]"
              >
                <h3 className="font-serif text-xl font-semibold text-primary">{pillar.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {page.showTeam ? (
        <section className="border-b border-border-gold-soft bg-page py-16 lg:py-20">
          <div className="mx-auto max-w-[1440px] px-5 text-start sm:px-8 lg:px-12">
            <h2 className="mb-8 font-serif text-2xl font-semibold text-primary sm:text-3xl">
              Leadership &amp; Advisory Team
            </h2>
            <TravelTeamGrid />
          </div>
        </section>
      ) : null}

      <TravelFaqBand
        eyebrow="Quick Answers"
        heading="Common Questions"
        summary="Direct answers from our Madinah operations and travel advisory desk."
        items={page.faqs}
        image={page.imageAspect === "4/5" ? groupOfficeMedia.madinahReception.image : page.image}
        imageAlt={page.imageAspect === "4/5" ? groupOfficeMedia.madinahReception.alt : page.imageAlt}
        surface="card"
      />

      <TravelRelatedGrid eyebrow="About Paradise Promises Travels" heading="Explore More About Our Team" items={related} />
      <TravelFinalCtaSection data={travelHomeSections.finalCta} />
    </>
  );
}
