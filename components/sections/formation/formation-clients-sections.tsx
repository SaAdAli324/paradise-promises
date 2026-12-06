import { Star } from "lucide-react";
import { CornerDotWave } from "@/components/ui/corner-dot-wave";
import { FormationClientLogosSection } from "@/components/sections/formation/formation-client-logos-section";
import { FormationSectionHeader } from "@/components/sections/formation/formation-section-header";
import type { ClientsPageData } from "@/content/formation/clients-gallery-content";
import { getFormationIcon } from "@/lib/formation-icons";

interface FormationClientsSectionsProps {
  data: ClientsPageData;
}

/** Clients Sections 2–4: Permissioned logo slots, Case Story outlines, and Testimonial slots. */
export function FormationClientsSections({ data }: FormationClientsSectionsProps) {
  return (
    <>
      <FormationClientLogosSection logoGrid={data.logoGrid} />

      <section
        aria-labelledby="case-stories-heading"
        className="relative overflow-clip border-y border-border-strong/50 bg-subtle py-20 lg:py-28"
      >
        <CornerDotWave position="top-start" />
        <CornerDotWave position="bottom-end" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8">
          <FormationSectionHeader
            id="case-stories-heading"
            eyebrow={data.caseStories.eyebrow}
            heading={data.caseStories.heading}
            intro={data.caseStories.intro}
          />

          <div className="mt-12 grid auto-rows-fr grid-cols-1 gap-7 lg:grid-cols-3">
            {data.caseStories.items.map((story, index) => (
              <article
                key={story.id}
                data-reveal="up"
                data-reveal-delay={String(index)}
                className="flex h-full flex-col justify-between rounded-[var(--radius-sm)] border border-border-strong/60 border-t-[3px] border-t-gold bg-card p-8 text-start shadow-[var(--shadow-card)]"
              >
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-gold-text uppercase">
                    {story.sectorLabel}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-primary">
                    {story.clientLabel}
                  </h3>
                  <dl className="mt-6 space-y-4 border-t border-border-subtle pt-5 text-sm">
                    <div>
                      <dt className="text-[11px] font-semibold tracking-[0.14em] text-primary uppercase">
                        Challenge
                      </dt>
                      <dd className="mt-1 leading-relaxed text-ink-secondary">{story.challenge}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-semibold tracking-[0.14em] text-primary uppercase">
                        What We Did
                      </dt>
                      <dd className="mt-1 leading-relaxed text-ink-secondary">{story.whatWeDid}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-semibold tracking-[0.14em] text-gold-text uppercase">
                        Result
                      </dt>
                      <dd className="mt-1 leading-relaxed text-ink-secondary">{story.result}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="clients-testimonials-heading" className="bg-card py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <FormationSectionHeader
            id="clients-testimonials-heading"
            eyebrow={data.testimonials.eyebrow}
            heading={data.testimonials.heading}
            intro={data.testimonials.note}
          />
          <div className="mt-12 grid grid-cols-1 gap-10 border-t border-border-strong/60 pt-10 md:grid-cols-3 md:gap-x-0 md:gap-y-12">
            {data.testimonials.items.map((item, idx) => {
              const hasRating = item.ratingValue > 0;
              const ProfileIcon = item.icon ? getFormationIcon(item.icon) : null;
              return (
                <figure
                  key={item.id}
                  data-reveal="up"
                  data-reveal-delay={String(idx % 3)}
                  className={`flex flex-col justify-between text-start ${
                    idx > 0 ? "border-t border-border-subtle pt-8" : ""
                  } ${
                    idx >= 3
                      ? "md:border-t md:border-border-subtle md:pt-10"
                      : "md:border-t-0 md:pt-0"
                  } ${idx % 3 !== 0 ? "md:border-s md:ps-10" : ""} ${
                    idx % 3 !== 2 ? "md:pe-10" : ""
                  }`}
                >
                  <div>
                    {hasRating ? (
                      <div className="flex gap-1 text-gold" aria-label={item.ratingLabel}>
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star key={starIdx} className="h-4 w-4 fill-current" aria-hidden="true" />
                        ))}
                      </div>
                    ) : (
                      <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-gold-text uppercase">
                        {ProfileIcon ? <ProfileIcon className="h-4 w-4" aria-hidden="true" /> : null}
                        <span>{item.ratingLabel}</span>
                      </p>
                    )}
                    <blockquote className="mt-5 font-serif text-lg leading-relaxed text-primary">
                      {`“${item.quote}”`}
                    </blockquote>
                  </div>
                  <figcaption className="mt-6 border-t border-border-subtle pt-4">
                    <p className="text-sm font-semibold text-primary">{item.clientName}</p>
                    <p className="mt-0.5 text-xs text-ink-secondary">{item.clientRole}</p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
