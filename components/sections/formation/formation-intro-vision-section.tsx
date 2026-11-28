import type { FormationHomeData } from "@/types/formation";

interface FormationIntroVisionSectionProps {
  data: FormationHomeData["introVision"];
}

export function FormationIntroVisionSection({
  data,
}: FormationIntroVisionSectionProps) {
  return (
    <section
      aria-labelledby="intro-vision-heading"
      className="border-y border-border-subtle bg-subtle py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-8 text-start lg:col-span-5">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">
              {data.label}
            </p>
            <h2
              id="intro-vision-heading"
              className="mt-3 font-serif text-3xl leading-[1.12] font-semibold tracking-tight text-primary sm:text-4xl"
            >
              {data.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              {data.paragraph}
            </p>
          </div>

          <div
            data-surface="dark"
            className="rounded-[var(--radius-md)] border border-border-gold-soft border-t-[3px] border-t-gold bg-primary p-7 text-on-primary shadow-[var(--shadow-panel)]"
          >
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 rotate-45 bg-gold-bright"
              />
              <h3 className="text-[11px] font-semibold tracking-[0.2em] text-gold-bright uppercase">
                {data.visionLabel}
              </h3>
            </div>
            <p className="mt-3 font-serif text-lg leading-relaxed text-on-primary">
              {data.visionStatement}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-md)] border border-border-subtle bg-border-subtle shadow-[var(--shadow-card)] sm:grid-cols-2 lg:col-span-7">
          {data.keyPoints.map((point) => (
            <article
              key={point.number}
              className="group flex flex-col justify-between bg-card p-7 text-start transition-colors duration-[var(--duration-fast)] hover:bg-page motion-reduce:transition-none"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-4xl leading-none font-semibold text-gold/75">
                  {point.number}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-border-gold-soft transition-colors group-hover:bg-gold"
                />
              </div>
              <div className="mt-8">
                <h3 className="font-serif text-xl font-semibold text-primary">
                  {point.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {point.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
