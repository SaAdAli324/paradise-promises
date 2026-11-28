import Link from "next/link";
import { ActionLink } from "@/components/ui/action-link";
import type { FormationHomeData } from "@/types/formation";

interface FormationVision2030SectionProps {
  data: FormationHomeData["vision2030"];
}

export function FormationVision2030Section({
  data,
}: FormationVision2030SectionProps) {
  return (
    <section
      aria-labelledby="vision-2030-heading"
      className="border-b border-border-subtle bg-subtle py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl border-s-[3px] border-gold ps-5 text-start">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">
              {data.label}
            </p>
            <h2
              id="vision-2030-heading"
              className="mt-2 font-serif text-3xl leading-[1.12] font-semibold tracking-tight text-primary sm:text-4xl lg:text-[2.5rem]"
            >
              {data.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              {data.paragraph}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <ActionLink href={data.primaryCtaHref} variant="primary">
              {data.primaryCtaLabel}
            </ActionLink>
            <Link
              href={data.secondaryCtaHref}
              prefetch={false}
              className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-sm)] border border-border-strong bg-card px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-primary uppercase transition-colors hover:border-primary hover:bg-primary-tint"
            >
              {data.secondaryCtaLabel}
            </Link>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {data.pillars.map((pillar) => (
            <article
              key={pillar.number}
              className="flex flex-col justify-between rounded-[var(--radius-md)] border border-border-subtle border-t-[3px] border-t-gold bg-card p-6 text-start shadow-[var(--shadow-card)]"
            >
              <span className="font-mono text-xs font-semibold tracking-[0.22em] text-gold-text">
                {pillar.number}
              </span>
              <div className="mt-6">
                <h3 className="font-serif text-xl font-semibold text-primary">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {pillar.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <dl
          data-surface="dark"
          className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-lg)] border border-border-gold-soft bg-border-gold-soft shadow-[var(--shadow-panel)] sm:grid-cols-2 lg:grid-cols-4"
        >
          {data.statistics.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col justify-between bg-primary p-7 text-start text-on-primary"
            >
              <div>
                <dd className="font-serif text-4xl font-semibold text-gold-bright">
                  {stat.value}
                </dd>
                <dt className="mt-2 text-xs font-semibold tracking-[0.14em] text-on-primary-secondary uppercase">
                  {stat.label}
                </dt>
              </div>
              {stat.sourceNote ? (
                <p className="mt-4 font-mono text-[11px] text-on-primary-muted">
                  {stat.sourceNote}
                </p>
              ) : null}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
