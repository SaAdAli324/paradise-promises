import { CornerDotWave } from "@/components/ui/corner-dot-wave";
import { getFormationIcon } from "@/lib/formation-icons";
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
      className="relative overflow-clip border-y border-border-strong/50 bg-subtle py-20 lg:py-32"
    >
      <CornerDotWave position="top-start" />
      <CornerDotWave position="bottom-end" />

      <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="text-start lg:sticky lg:top-28 lg:col-span-5">
          <div data-reveal="up">
            <div className="inline-flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold-text" />
              <p className="text-[11px] font-semibold tracking-[0.24em] text-gold-text uppercase">
                {data.label}
              </p>
            </div>

            <h2
              id="intro-vision-heading"
              className="mt-5 font-serif text-3xl leading-[1.08] font-semibold tracking-[-0.02em] text-primary sm:text-4xl lg:text-[2.75rem]"
            >
              {data.heading}
            </h2>

            {data.paragraph ? (
              <p className="mt-5 text-base leading-relaxed text-ink-secondary">
                {data.paragraph}
              </p>
            ) : null}

            <div className="mt-10 border-s-2 border-gold ps-6">
              <h3 className="text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">
                {data.visionLabel}
              </h3>
              <p className="mt-3 font-serif text-xl leading-relaxed text-primary">
                {data.visionStatement}
              </p>
            </div>
          </div>
        </div>

        <ul className="divide-y divide-border-strong/60 border-y border-border-strong/60 lg:col-span-7">
          {data.keyPoints.map((point, index) => {
            const PointIcon = point.icon ? getFormationIcon(point.icon) : null;

            return (
              <li
                key={point.title}
                data-reveal="up"
                data-reveal-delay={String(Math.min(index, 4))}
                className="group flex items-start gap-5 py-8 text-start lg:py-9"
              >
                {PointIcon ? (
                  <PointIcon
                    className="mt-1 h-7 w-7 shrink-0 text-gold-text transition-colors group-hover:text-primary"
                    strokeWidth={1.65}
                    aria-hidden="true"
                  />
                ) : null}
                <div>
                  <h3 className="font-serif text-2xl leading-snug font-semibold text-primary">
                    {point.title}
                  </h3>
                  {point.description ? (
                    <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
                      {point.description}
                    </p>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
