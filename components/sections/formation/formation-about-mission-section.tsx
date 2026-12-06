import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatedMetricValue } from "@/components/ui/animated-metric-value";
import { EditorialMediaFrame } from "@/components/ui/editorial-media-frame";
import type { FormationHomeData } from "@/types/formation";

interface FormationAboutMissionSectionProps {
  data: FormationHomeData["aboutMission"];
}

export function FormationAboutMissionSection({
  data,
}: FormationAboutMissionSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-mission-heading"
      className="bg-card py-20 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div
          data-reveal="fade"
          className="mb-12 flex items-center justify-between border-b border-border-subtle pb-4"
        >
          <div className="inline-flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rotate-45 bg-gold-text"
            />
            <p className="text-[11px] font-semibold tracking-[0.24em] text-gold-text uppercase">
              {data.label}
            </p>
          </div>
          <span className="hidden font-mono text-[11px] tracking-[0.18em] text-ink-muted uppercase sm:inline">
            {data.regionLabel}
          </span>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div data-reveal="scale" className="lg:col-span-6">
            <EditorialMediaFrame
              image={data.photo}
              alt={data.photoAlt}
              placeholderLabel={data.photoPlaceholderLabel}
              aspect="4/3"
              sizes="(max-width: 1023px) 100vw, 48vw"
              className="rounded-[var(--radius-xs)] border-0 shadow-[var(--shadow-panel)]"
            />
            <div className="mt-4 flex items-center justify-between text-[11px] font-medium tracking-[0.16em] text-ink-muted uppercase">
              <span>{data.photoCaption}</span>
              <span aria-hidden="true" className="h-px w-12 bg-gold/70" />
            </div>
          </div>

          <div
            data-reveal="up"
            data-reveal-delay="1"
            className="text-start lg:col-span-6"
          >
            <h2
              id="about-mission-heading"
              className="font-serif text-3xl leading-[1.08] font-semibold tracking-[-0.02em] text-primary sm:text-4xl lg:text-[2.9rem]"
            >
              {data.heading}
            </h2>

            <p className="mt-7 text-lg leading-[1.65] text-ink-secondary lg:text-[1.2rem]">
              {data.missionStatement}
            </p>

            <dl className="mt-10 grid grid-cols-1 gap-8 border-y border-border-subtle py-7 sm:grid-cols-2">
              {data.metrics.map((metric, index) => (
                <div
                  key={metric.label}
                  className={
                    index > 0 ? "sm:border-s sm:border-border-subtle sm:ps-8" : ""
                  }
                >
                  <dd className="font-serif text-3xl leading-none font-semibold tracking-tight text-primary sm:text-4xl">
                    <AnimatedMetricValue value={metric.value} />
                  </dd>
                  <dt className="mt-2.5 text-xs leading-relaxed font-medium text-ink-secondary">
                    {metric.label}
                  </dt>
                </div>
              ))}
            </dl>

            <div className="mt-9">
              <Link
                href={data.aboutLinkHref}
                prefetch={false}
                className="group inline-flex min-h-11 items-center gap-2.5 border-b-2 border-primary pb-1.5 text-xs font-semibold tracking-[0.16em] text-primary uppercase transition-colors hover:border-gold-text hover:text-gold-text"
              >
                <span>{data.aboutLinkLabel}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-[var(--duration-fast)] group-hover:-translate-y-0.5 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
