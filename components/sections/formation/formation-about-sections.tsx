import { CornerDotWave } from "@/components/ui/corner-dot-wave";
import { EditorialMediaFrame } from "@/components/ui/editorial-media-frame";
import { FormationSectionHeader } from "@/components/sections/formation/formation-section-header";
import { getFormationIcon } from "@/lib/formation-icons";
import type { FormationAboutData } from "@/types/formation-pages";

interface FormationAboutSectionsProps {
  data: FormationAboutData;
}

/** About Us Sections 2–5: Story, Mission & Vision, Values, and Team profiles. */
export function FormationAboutSections({ data }: FormationAboutSectionsProps) {
  return (
    <>
      <section aria-labelledby="about-story-heading" className="bg-card py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <div data-reveal="scale" className="lg:col-span-6">
            <EditorialMediaFrame
              image={data.story.photo}
              alt={data.story.photoAlt}
              placeholderLabel={data.story.photoCaption}
              aspect="4/3"
              sizes="(max-width: 1023px) 100vw, 48vw"
              className="rounded-[var(--radius-xs)] border-0 shadow-[var(--shadow-panel)]"
            />
            <p className="mt-3.5 text-[11px] font-medium tracking-[0.16em] text-ink-muted uppercase">
              {data.story.photoCaption}
            </p>
          </div>

          <div data-reveal="up" data-reveal-delay="1" className="text-start lg:col-span-6">
            <div className="inline-flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold-text" />
              <p className="text-[11px] font-semibold tracking-[0.24em] text-gold-text uppercase">
                {data.story.eyebrow}
              </p>
            </div>
            <h2
              id="about-story-heading"
              className="mt-5 font-serif text-3xl leading-[1.08] font-semibold tracking-[-0.02em] text-primary sm:text-4xl"
            >
              {data.story.heading}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-secondary">
              {data.story.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="about-mission-vision-heading"
        className="relative overflow-clip border-y border-border-strong/50 bg-subtle py-20 lg:py-28"
      >
        <CornerDotWave position="top-start" />
        <CornerDotWave position="bottom-end" />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8">
          <h2 id="about-mission-vision-heading" className="sr-only">
            Mission and Vision
          </h2>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
            <article data-reveal="up" className="border-t-[3px] border-t-gold bg-card p-8 text-start shadow-[var(--shadow-card)] lg:p-10">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">
                {data.missionVision.missionLabel}
              </p>
              <p className="mt-4 font-serif text-2xl leading-relaxed text-primary">
                {data.missionVision.missionText}
              </p>
            </article>
            <article data-reveal="up" data-reveal-delay="1" className="border-t-[3px] border-t-primary bg-card p-8 text-start shadow-[var(--shadow-card)] lg:p-10">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">
                {data.missionVision.visionLabel}
              </p>
              <p className="mt-4 font-serif text-2xl leading-relaxed text-primary">
                {data.missionVision.visionText}
              </p>
            </article>
          </div>

          <div className="mt-20">
            <FormationSectionHeader
              id="about-values-heading"
              eyebrow={data.values.eyebrow}
              heading={data.values.heading}
            />
            <div className="mt-12 grid auto-rows-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {data.values.items.map((value, index) => {
                const Icon = value.icon ? getFormationIcon(value.icon) : null;
                return (
                  <article
                    key={value.title}
                    data-reveal="up"
                    data-reveal-delay={String(Math.min(index, 3))}
                    className="flex h-full flex-col justify-between rounded-[var(--radius-sm)] border border-border-strong/60 bg-card p-7 text-start shadow-[var(--shadow-card)]"
                  >
                    <div>
                      {Icon ? <Icon className="h-7 w-7 text-gold-text" strokeWidth={1.65} aria-hidden="true" /> : null}
                      <h3 className="mt-5 font-serif text-xl font-semibold text-primary">{value.title}</h3>
                      {value.description ? (
                        <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">{value.description}</p>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-team-heading" className="bg-card py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <FormationSectionHeader
            id="about-team-heading"
            eyebrow={data.team.eyebrow}
            heading={data.team.heading}
            intro={data.team.intro}
          />
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {data.team.members.map((member, index) => (
              <article
                key={member.id}
                data-reveal="up"
                data-reveal-delay={String(index)}
                className="flex flex-col justify-between rounded-[var(--radius-sm)] border border-border-strong/60 border-t-[3px] border-t-gold bg-page p-6 text-start shadow-[var(--shadow-card)]"
              >
                <div>
                  <EditorialMediaFrame
                    image={member.photo}
                    alt={`${member.name} — ${member.role}`}
                    placeholderLabel={member.photoPlaceholderLabel}
                    aspect="4/5" objectPosition="top"
                    sizes="(max-width: 767px) 100vw, 31vw" className="rounded-[var(--radius-xs)]"
                  />
                  <h3 className="mt-6 font-serif text-xl font-semibold text-primary">{member.name}</h3>
                  <p className="mt-1 text-xs font-semibold tracking-[0.12em] text-gold-text uppercase">{member.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{member.bioSlot}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
