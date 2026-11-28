import { Clock, Globe } from "lucide-react";
import { PlaceholderFrame } from "@/components/ui/placeholder-frame";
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
      className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:py-24"
    >
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
        <div className="text-start lg:col-span-7">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">
            {data.label}
          </p>
          <h2
            id="industries-heading"
            className="mt-3 font-serif text-3xl leading-[1.12] font-semibold tracking-tight text-primary sm:text-4xl lg:text-[2.5rem]"
          >
            {data.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">
            {data.intro}
          </p>

          <ul className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-md)] border border-border-subtle bg-border-subtle sm:grid-cols-2">
            {data.industries.map((industry, index) => (
              <li
                key={industry}
                className="group flex items-center justify-between gap-3 bg-card px-4 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-primary-tint/50"
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-gold-text">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{industry}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rotate-45 bg-border-strong transition-colors group-hover:bg-gold"
                />
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-[var(--radius-md)] border border-border-subtle bg-subtle p-6">
            <h3 className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              <Globe className="h-4 w-4 text-gold-text" aria-hidden="true" />
              <span>{data.countriesHeading}</span>
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {data.countries.map((country) => (
                <li
                  key={country}
                  className="rounded-[var(--radius-xs)] border border-border-subtle bg-card px-3.5 py-1.5 text-xs font-semibold text-primary"
                >
                  {country}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <PlaceholderFrame
            label={data.photoPlaceholderLabel}
            aspect="4/5"
            className="shadow-[var(--shadow-card)]"
          />

          <div
            data-surface="dark"
            className="relative z-10 mt-4 rounded-[var(--radius-md)] border border-border-gold-ring border-t-[3px] border-t-gold bg-primary p-6 text-start text-on-primary shadow-[var(--shadow-panel)] lg:-mt-20 lg:me-10"
          >
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-gold-bright uppercase">
              <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{data.completionTimeLabel}</span>
            </div>
            <p className="mt-2 font-serif text-3xl font-semibold text-on-primary sm:text-4xl">
              {data.completionTimeValue}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-on-primary-secondary">
              {data.completionTimeNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
