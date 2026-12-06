import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatedMetricValue } from "@/components/ui/animated-metric-value";
import type { FormationHomeData } from "@/types/formation";

interface FormationVision2030SectionProps {
  data: FormationHomeData["vision2030"];
}

export function FormationVision2030Section({
  data,
}: FormationVision2030SectionProps) {
  return (
    <section
      data-surface="dark"
      aria-labelledby="vision-2030-heading"
      className="relative overflow-hidden border-y border-border-gold-soft bg-primary py-20 text-on-primary transition-colors duration-[var(--duration-base)] motion-reduce:transition-none lg:py-32"
    >
      {data.backgroundPhoto ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src={data.backgroundPhoto}
            alt=""
            fill
            sizes="100vw"
            placeholder="blur"
            className="object-cover object-center opacity-20"
          />
          <div className="absolute inset-0 bg-linear-to-b from-primary/88 via-primary/80 to-primary-deep/94" />
        </div>
      ) : null}

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8">
        <div
          data-reveal="up"
          className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl text-start">
            <div className="inline-flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              <p className="text-[11px] font-semibold tracking-[0.24em] text-gold-bright uppercase">
                {data.label}
              </p>
            </div>
            <h2
              id="vision-2030-heading"
              className="mt-5 font-serif text-3xl leading-[1.08] font-semibold tracking-[-0.02em] text-on-primary sm:text-4xl lg:text-[2.9rem]"
            >
              {data.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-on-primary-secondary sm:text-lg">
              {data.paragraph}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              href={data.primaryCtaHref}
              className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-xs)] bg-gold px-6 py-3 text-xs font-semibold tracking-[0.16em] text-primary-deep uppercase transition-colors hover:bg-gold-bright"
            >
              {data.primaryCtaLabel}
            </Link>
            <Link
              href={data.secondaryCtaHref}
              prefetch={false}
              className="group inline-flex min-h-12 items-center gap-2 border-b border-border-white-soft pb-1 text-xs font-semibold tracking-[0.16em] text-on-primary uppercase transition-colors hover:border-gold-bright hover:text-gold-bright"
            >
              <span>{data.secondaryCtaLabel}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-[var(--duration-fast)] group-hover:-translate-y-0.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-1 gap-10 border-y border-border-gold-soft/65 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {data.statistics.map((stat, index) => (
            <div
              key={stat.label}
              data-reveal="up"
              data-reveal-delay={String(Math.min(index, 4))}
              className={`flex flex-col justify-between text-start ${
                index > 0 ? "lg:border-s lg:border-border-gold-soft/45 lg:ps-8" : ""
              }`}
            >
              <div>
                <dd className="font-serif text-5xl leading-none font-semibold tracking-tight text-gold-bright lg:text-[3.75rem]">
                  <AnimatedMetricValue value={stat.value} />
                </dd>
                <dt className="mt-3.5 text-sm leading-snug font-medium text-on-primary">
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

        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {data.pillars.map((pillar, index) => (
            <article
              key={pillar.title}
              data-reveal="up"
              data-reveal-delay={String(Math.min(index, 4))}
              className="border-t-2 border-gold/80 pt-6 text-start"
            >
              <h3 className="mt-0 font-serif text-xl leading-snug font-semibold text-on-primary">
                {pillar.title}
              </h3>
              {pillar.description ? (
                <p className="mt-3 text-sm leading-relaxed text-on-primary-secondary">
                  {pillar.description}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
