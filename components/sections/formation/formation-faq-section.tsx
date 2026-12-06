import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Accordion } from "@/components/ui/accordion";
import { EditorialMediaFrame } from "@/components/ui/editorial-media-frame";
import type { FormationHomeData } from "@/types/formation";

interface FormationFaqSectionProps {
  data: FormationHomeData["faq"];
}

export function FormationFaqSection({ data }: FormationFaqSectionProps) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-border-strong/50 bg-subtle py-20 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="text-start lg:sticky lg:top-28 lg:col-span-5">
          <div data-reveal="up">
            <div className="inline-flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold-text" />
              <p className="text-[11px] font-semibold tracking-[0.24em] text-gold-text uppercase">
                {data.label}
              </p>
            </div>

            <h2
              id="faq-heading"
              className="mt-5 font-serif text-3xl leading-[1.08] font-semibold tracking-[-0.02em] text-primary sm:text-4xl lg:text-[2.75rem]"
            >
              {data.heading}
            </h2>

            {data.intro ? (
              <p className="mt-4 max-w-md text-base leading-relaxed text-ink-secondary">
                {data.intro}
              </p>
            ) : null}

            <div className="mt-8">
              <EditorialMediaFrame
                image={data.photo}
                alt={data.photoAlt}
                placeholderLabel={data.photoPlaceholderLabel}
                aspect="4/3"
                sizes="(max-width: 1023px) 100vw, 40vw"
                className="rounded-[var(--radius-xs)] border-0 shadow-[var(--shadow-panel)]"
              />
            </div>

            <div className="mt-7 flex flex-col gap-3 border-t-2 border-gold pt-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="font-serif text-xl font-semibold text-primary">
                  {data.helpBoxHeading}
                </h3>
                {data.helpBoxBody ? (
                  <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-ink-secondary">
                    {data.helpBoxBody}
                  </p>
                ) : null}
              </div>
              <Link
                href={data.helpBoxCtaHref}
                className="group inline-flex min-h-10 shrink-0 items-center gap-1.5 border-b-2 border-primary pb-1 text-xs font-semibold tracking-[0.16em] text-primary uppercase transition-colors hover:border-gold-text hover:text-gold-text"
              >
                <span>{data.helpBoxCtaLabel}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-[var(--duration-fast)] group-hover:-translate-y-0.5 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>

        <div data-reveal="up" data-reveal-delay="1" className="lg:col-span-7">
          <Accordion items={data.items} />
        </div>
      </div>
    </section>
  );
}
