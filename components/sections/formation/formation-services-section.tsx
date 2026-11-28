import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { FormationHomeData } from "@/types/formation";

interface FormationServicesSectionProps {
  data: FormationHomeData["services"];
}

export function FormationServicesSection({
  data,
}: FormationServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:py-24"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl text-start">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">
            {data.label}
          </p>
          <h2
            id="services-heading"
            className="mt-3 font-serif text-3xl leading-[1.12] font-semibold tracking-tight text-primary sm:text-4xl lg:text-[2.6rem]"
          >
            {data.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            {data.intro}
          </p>
        </div>

        <Link
          href={data.viewAllHref}
          prefetch={false}
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-primary bg-primary px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-on-primary uppercase transition-colors hover:bg-primary-hover"
        >
          <span>{data.viewAllLabel}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-lg)] border border-border-subtle bg-border-subtle shadow-[var(--shadow-card)] md:grid-cols-2 lg:grid-cols-3">
        {data.items.map((service) => (
          <Link
            key={service.number}
            href={service.href}
            prefetch={false}
            className="group relative flex flex-col justify-between bg-card p-7 text-start transition-colors duration-[var(--duration-fast)] hover:bg-primary-tint/45 motion-reduce:transition-none sm:p-8"
          >
            <span
              aria-hidden="true"
              className="pp-origin-inline-start pointer-events-none absolute inset-x-0 top-0 h-[3px] scale-x-0 bg-gold transition-transform duration-[var(--duration-base)] ease-[var(--ease-standard)] group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
            />

            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold tracking-[0.22em] text-gold-text">
                  {service.number}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border-subtle text-ink-muted transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-primary-deep">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <h3 className="mt-6 font-serif text-2xl leading-snug font-semibold text-primary">
                {service.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {service.description}
              </p>
            </div>

            <div className="mt-7 flex items-center gap-3 pt-4">
              <span
                aria-hidden="true"
                className="pp-origin-inline-start h-0.5 w-6 bg-gold transition-transform duration-[var(--duration-base)] group-hover:scale-x-150 motion-reduce:transition-none"
              />
              <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-primary uppercase">
                {service.number} / 06
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
