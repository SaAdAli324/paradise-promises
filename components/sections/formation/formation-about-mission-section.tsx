import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PlaceholderFrame } from "@/components/ui/placeholder-frame";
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
      className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:py-24"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="relative lg:col-span-6">
          <PlaceholderFrame
            label={data.photoPlaceholderLabel}
            aspect="4/3"
            className="shadow-[var(--shadow-card)]"
          />

          <dl
            data-surface="dark"
            className="relative z-10 mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-md)] border border-border-gold-ring bg-border-gold-soft shadow-[var(--shadow-panel)] sm:grid-cols-2 lg:-mt-16 lg:ms-12"
          >
            {data.metrics.map((metric) => (
              <div
                key={metric.label}
                className="bg-primary px-6 py-5 text-start text-on-primary"
              >
                <dd className="font-serif text-3xl font-semibold text-gold-bright sm:text-4xl">
                  {metric.value}
                </dd>
                <dt className="mt-1.5 text-[11px] font-semibold tracking-[0.16em] text-on-primary-secondary uppercase">
                  {metric.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="text-start lg:col-span-6 lg:ps-8">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">
            {data.label}
          </p>

          <h2
            id="about-mission-heading"
            className="mt-3 font-serif text-3xl leading-[1.12] font-semibold tracking-tight text-primary sm:text-4xl lg:text-[2.6rem]"
          >
            {data.heading}
          </h2>

          <div className="mt-7 border-s-[3px] border-gold ps-6">
            <p className="font-serif text-xl leading-relaxed text-ink sm:text-2xl">
              {data.missionStatement}
            </p>
          </div>

          <div className="mt-9">
            <Link
              href={data.aboutLinkHref}
              prefetch={false}
              className="group inline-flex min-h-11 items-center gap-3 rounded-[var(--radius-sm)] border border-border-strong bg-card px-5 py-2.5 text-xs font-semibold tracking-[0.16em] text-primary uppercase transition-colors hover:border-primary hover:bg-primary hover:text-on-primary"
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
    </section>
  );
}
