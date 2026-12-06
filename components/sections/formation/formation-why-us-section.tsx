import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getFormationIcon } from "@/lib/formation-icons";
import type { FormationHomeData } from "@/types/formation";

interface FormationWhyUsSectionProps {
  data: FormationHomeData["whyChooseUs"];
}

export function FormationWhyUsSection({ data }: FormationWhyUsSectionProps) {
  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="border-t border-border-primary-subtle bg-primary-tint py-20 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div
          data-reveal="up"
          className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl text-start">
            <div className="inline-flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold-text" />
              <p className="text-[11px] font-semibold tracking-[0.24em] text-gold-text uppercase">
                {data.label}
              </p>
            </div>
            <h2
              id="why-choose-us-heading"
              className="mt-5 font-serif text-3xl leading-[1.08] font-semibold tracking-[-0.02em] text-primary sm:text-4xl lg:text-[2.9rem]"
            >
              {data.heading}
            </h2>
            {data.intro ? (
              <p className="mt-4 text-base leading-relaxed text-ink-secondary">
                {data.intro}
              </p>
            ) : null}
          </div>

          <Link
            href={data.ctaHref}
            className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2.5 rounded-[var(--radius-xs)] bg-primary px-6 py-3 text-xs font-semibold tracking-[0.16em] text-on-primary uppercase transition-colors hover:bg-primary-hover"
          >
            <span>{data.ctaLabel}</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-[var(--duration-fast)] group-hover:-translate-y-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </Link>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {data.reasons.map((reason, index) => {
            const ReasonIcon = reason.icon
              ? getFormationIcon(reason.icon)
              : null;

            return (
              <li
                key={reason.title}
                data-reveal="up"
                data-reveal-delay={String(Math.min(index, 4))}
                className="border-t-[3px] border-t-gold bg-card p-8 text-start shadow-[var(--shadow-card)] lg:p-10"
              >
                {ReasonIcon ? (
                  <ReasonIcon
                    className="h-8 w-8 text-gold-text lg:h-9 lg:w-9"
                    strokeWidth={1.65}
                    aria-hidden="true"
                  />
                ) : null}
                <h3 className="mt-7 font-serif text-2xl leading-snug font-semibold text-primary">
                  {reason.title}
                </h3>
                {reason.description ? (
                  <p className="mt-3.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {reason.description}
                  </p>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
