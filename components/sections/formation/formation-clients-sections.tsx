import { CornerDotWave } from "@/components/ui/corner-dot-wave";
import { FormationClientLogosSection } from "@/components/sections/formation/formation-client-logos-section";
import { FormationReviewCard } from "@/components/sections/formation/formation-review-card";
import { FormationSectionHeader } from "@/components/sections/formation/formation-section-header";
import { getDepartmentContact } from "@/config/site";
import type { ClientsPageData } from "@/content/formation/clients-gallery-content";

interface FormationClientsSectionsProps {
  data: ClientsPageData;
}

/** Clients Sections 2–4: Permissioned logo grid, engagement scenarios, and Facebook-verified reviews. */
export function FormationClientsSections({ data }: FormationClientsSectionsProps) {
  const facebookHref =
    getDepartmentContact("formation").socials.find((s) => s.id === "facebook")
      ?.href ?? null;
  const reviewColsClass =
    data.testimonials.items.length === 2
      ? "md:grid-cols-2"
      : "md:grid-cols-2 lg:grid-cols-3";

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
          <div className={`mt-12 grid auto-rows-fr grid-cols-1 gap-7 ${reviewColsClass}`}>
            {data.testimonials.items.map((item, idx) => (
              <FormationReviewCard
                key={item.id}
                item={item}
                verifyHref={facebookHref}
                revealDelay={idx % 3}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
