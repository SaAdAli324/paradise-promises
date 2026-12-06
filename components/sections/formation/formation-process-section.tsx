import { getFormationIcon } from "@/lib/formation-icons";
import { buildOptimizedBackgroundImage } from "@/lib/image-background";
import type { FormationHomeData } from "@/types/formation";

interface FormationProcessSectionProps {
  data: FormationHomeData["process"];
}

export function FormationProcessSection({
  data,
}: FormationProcessSectionProps) {
  const backgroundImage = data.backgroundPhoto
    ? buildOptimizedBackgroundImage(data.backgroundPhoto)
    : undefined;

  return (
    <section
      data-surface="dark"
      aria-labelledby="process-heading"
      className="relative overflow-hidden border-y border-border-gold-soft bg-primary py-20 text-on-primary transition-colors duration-[var(--duration-base)] motion-reduce:transition-none lg:py-32"
    >
      {backgroundImage ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div
            className="pp-fixed-bg absolute inset-0 opacity-40"
            style={{ backgroundImage }}
          />
          <div className="absolute inset-0 bg-linear-to-b from-primary/78 via-primary/65 to-primary-deep/88" />
        </div>
      ) : null}

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="text-start">
          <div data-reveal="up" className="max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              <p className="text-[11px] font-semibold tracking-[0.24em] text-gold-bright uppercase">
                {data.label}
              </p>
            </div>
            <h2
              id="process-heading"
              className="mt-5 font-serif text-3xl leading-[1.08] font-semibold tracking-[-0.02em] text-on-primary sm:text-4xl lg:text-[2.9rem]"
            >
              {data.heading}
            </h2>
          </div>
        </div>

        <div className="relative mt-16">
          <div
            aria-hidden="true"
            data-reveal="line"
            className="pp-origin-inline-start pointer-events-none absolute inset-x-0 top-6 hidden h-px bg-gold/50 lg:block"
          />

          <ol className="grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-8">
            {data.steps.map((step, index) => {
              const StepIcon = step.icon ? getFormationIcon(step.icon) : null;

              return (
                <li
                  key={step.number ?? step.title}
                  data-reveal="up"
                  data-reveal-delay={String(Math.min(index, 4))}
                  className="group relative border-s border-gold/45 ps-10 text-start lg:border-s-0 lg:ps-0"
                >
                  {StepIcon ? (
                    <span
                      aria-hidden="true"
                      className="absolute -start-6 top-0 flex h-12 w-12 items-center justify-center rounded-full border border-gold/80 bg-primary-deep text-gold-bright transition-colors group-hover:border-gold-bright group-hover:bg-gold group-hover:text-primary-deep lg:static lg:mb-7"
                    >
                      <StepIcon
                        className="h-5 w-5 lg:h-[22px] lg:w-[22px]"
                        strokeWidth={1.7}
                      />
                    </span>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute -start-[5px] top-1.5 h-2.5 w-2.5 rotate-45 border border-gold bg-primary transition-colors group-hover:bg-gold-bright lg:static lg:mb-8 lg:block lg:h-3 lg:w-3"
                    />
                  )}

                  <span className="font-serif text-5xl leading-none font-semibold text-gold-bright/90 transition-colors group-hover:text-gold-bright">
                    {step.number}
                  </span>

                  <h3 className="mt-5 font-serif text-xl leading-snug font-semibold text-on-primary">
                    {step.title}
                  </h3>

                  {step.description ? (
                    <p className="mt-3 text-sm leading-relaxed text-on-primary-secondary">
                      {step.description}
                    </p>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
