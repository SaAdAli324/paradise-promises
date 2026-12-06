import { Clock, Globe } from "lucide-react";
import { EditorialMediaFrame } from "@/components/ui/editorial-media-frame";
import { getFormationIcon } from "@/lib/formation-icons";
import type { FormationHomeData } from "@/types/formation";

interface FormationIndustriesSectionProps {
  data: FormationHomeData["industries"];
}

export function FormationIndustriesSection({
  data,
}: FormationIndustriesSectionProps) {
  return (
    <section
      aria-labelledby="industries-heading"
      className="bg-card py-20 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="text-start lg:col-span-7">
          <div data-reveal="up">
            <div className="inline-flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold-text" />
              <p className="text-[11px] font-semibold tracking-[0.24em] text-gold-text uppercase">
                {data.label}
              </p>
            </div>

            <h2
              id="industries-heading"
              className="mt-5 font-serif text-3xl leading-[1.08] font-semibold tracking-[-0.02em] text-primary sm:text-4xl lg:text-[2.9rem]"
            >
              {data.heading}
            </h2>

            {data.intro ? (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
                {data.intro}
              </p>
            ) : null}
          </div>

          <ul className="mt-10 grid grid-cols-1 border-t border-border-subtle sm:grid-cols-2 sm:gap-x-10">
            {data.industries.map((industry, index) => {
              const Icon = getFormationIcon(industry.icon);

              return (
                <li
                  key={industry.name}
                  data-reveal="up"
                  data-reveal-delay={String(Math.min(index % 2, 2))}
                  className="group flex items-center justify-between gap-4 border-b border-border-subtle py-4 text-sm font-medium text-ink transition-colors hover:border-gold"
                >
                  <span className="flex items-center gap-3.5">
                    <Icon
                      className="h-5 w-5 shrink-0 text-gold-text transition-colors group-hover:text-primary sm:h-[22px] sm:w-[22px]"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                    <span className="transition-colors group-hover:text-primary">
                      {industry.name}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rotate-45 bg-border-strong transition-colors group-hover:bg-gold"
                  />
                </li>
              );
            })}
          </ul>

          <div
            data-reveal="up"
            className="mt-12 border-t border-border-strong/70 pt-8"
          >
            <h3 className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-gold-text uppercase">
              <Globe className="h-4 w-4" aria-hidden="true" />
              <span>{data.countriesHeading}</span>
            </h3>
            <ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm font-medium text-primary">
              {data.countries.map((country, index) => (
                <li key={country} className="inline-flex items-center gap-5">
                  {index > 0 ? (
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rotate-45 bg-gold"
                    />
                  ) : null}
                  <span>{country}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div data-reveal="scale" data-reveal-delay="1">
            <EditorialMediaFrame
              image={data.photo}
              alt={data.photoAlt}
              placeholderLabel={data.photoPlaceholderLabel}
              aspect="4/5"
              sizes="(max-width: 1023px) 100vw, 40vw"
              className="rounded-[var(--radius-xs)] border-0 shadow-[var(--shadow-panel)]"
            />
          </div>

          <div
            data-reveal="up"
            data-reveal-delay="2"
            className="mt-7 border-t-2 border-gold pt-5 text-start"
          >
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-gold-text uppercase">
              <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{data.completionTimeLabel}</span>
            </div>
            <p className="mt-2 font-serif text-3xl font-semibold tracking-tight text-primary">
              {data.completionTimeValue}
            </p>
            {data.completionTimeNote ? (
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {data.completionTimeNote}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
