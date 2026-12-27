import { Clock, Mail, ShieldCheck } from "lucide-react";
import { TravelFinalCtaSection } from "@/components/sections/travel/travel-final-cta-section";
import { TravelPageHero } from "@/components/sections/travel/travel-page-hero";
import { siteConfig } from "@/config/site";
import { travelCategoryHeroes } from "@/content/travel/category-heroes";
import { travelHomeSections } from "@/content/travel/travel-home-sections";
import type { BreadcrumbLinkItem } from "@/types/common";
import type { TravelLegalDocument } from "@/types/travel-pages";

interface TravelLegalTemplateProps {
  breadcrumbs: readonly BreadcrumbLinkItem[];
  document: TravelLegalDocument;
}

export function TravelLegalTemplate({
  breadcrumbs,
  document,
}: TravelLegalTemplateProps) {
  return (
    <>
      <TravelPageHero
        breadcrumbs={breadcrumbs}
        eyebrow={document.eyebrow}
        title={document.title}
        summary={document.summary}
        whatsappPrefill={document.whatsappPrefill}
        backgroundImage={travelCategoryHeroes.partnersInfo}
      />

      <section className="bg-page py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-10 px-5 text-start sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
          <aside className="space-y-6 rounded-[var(--radius-md)] border border-border-gold-soft border-t-[3px] border-t-gold bg-card p-7 shadow-[var(--shadow-card)] lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <div>
              <span className="font-mono text-xs tracking-[0.16em] text-gold-text uppercase">
                Document Overview
              </span>
              <p className="mt-2 font-serif text-xl font-semibold text-primary">
                On This Page
              </p>
              <p className="mt-1 font-mono text-[11px] text-ink-muted uppercase">
                Last updated: {document.lastUpdated}
              </p>
            </div>

            <nav aria-label="Policy sections" className="border-y border-border-gold-soft py-4">
              <ul className="space-y-2.5 text-sm">
                {document.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="font-medium text-ink transition-colors hover:text-primary"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-3 text-xs text-ink-secondary">
              <p className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-text" aria-hidden="true" />
                <span>
                  {siteConfig.groupName} · CR No. {siteConfig.commercialRegistrationNumber}
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-text" aria-hidden="true" />
                <span>{siteConfig.officeHours}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-text" aria-hidden="true" />
                <a
                  href={siteConfig.contactEmailHref ?? `mailto:${siteConfig.contactEmail}`}
                  className="font-medium text-primary hover:text-gold-text"
                >
                  {siteConfig.contactEmail}
                </a>
              </p>
            </div>
          </aside>

          <div className="space-y-6 lg:sticky lg:top-28 lg:col-span-8 lg:self-start">
            {document.sections.map((section) => (
              <article
                key={section.id}
                id={section.id}
                className="scroll-mt-28 rounded-[var(--radius-md)] border border-border-gold-soft border-t-2 border-t-gold bg-card p-7 shadow-[var(--shadow-card)] sm:p-8"
              >
                <h2 className="font-serif text-2xl font-semibold text-primary">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.bullets && section.bullets.length > 0 ? (
                  <ul className="mt-4 list-disc space-y-2 ps-5 text-sm leading-relaxed text-ink">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <TravelFinalCtaSection data={travelHomeSections.finalCta} />
    </>
  );
}
