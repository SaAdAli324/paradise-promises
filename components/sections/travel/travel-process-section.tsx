import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { TravelCredentialsBar } from "@/components/sections/travel/travel-credentials-bar";
import { TravelIcon } from "@/components/sections/travel/travel-icon";
import { BrandIcon } from "@/components/ui/brand-icon";
import { buildWhatsAppHref } from "@/config/site";
import type { TravelHomeData } from "@/types/travel";

interface TravelProcessSectionProps {
  data: TravelHomeData["processChapter"];
}

export function TravelProcessSection({ data }: TravelProcessSectionProps) {
  const whatsappHref = buildWhatsAppHref(data.ctaPrefill, "travel");

  return (
    <section
      id="chapter-process"
      data-surface="dark"
      aria-labelledby="travel-process-heading"
      className="relative overflow-hidden border-y border-border-gold-soft bg-primary py-20 text-on-primary lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src={data.backgroundImage}
          alt=""
          fill
          sizes="100vw"
          placeholder="blur"
          className="object-cover object-center opacity-20"
        />
        <div className="absolute inset-0 bg-linear-to-b from-primary/85 via-primary/78 to-primary-deep/94" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 text-start sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div data-reveal="up" className="max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              <span className="font-mono text-xs tracking-[0.18em] text-gold-bright uppercase">
                {data.chapterLabel}
              </span>
            </div>
            <h2
              id="travel-process-heading"
              className="mt-4 font-serif text-3xl font-semibold sm:text-4xl lg:text-[2.75rem]"
            >
              {data.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-on-primary-secondary">
              {data.summary}
            </p>
          </div>

          {whatsappHref.startsWith("https://") ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-[var(--radius-pill)] bg-gold px-6 py-2.5 text-sm font-semibold text-primary-deep transition-colors hover:bg-gold-bright"
            >
              <BrandIcon name="whatsapp" className="h-4 w-4" />
              <span>{data.ctaLabel}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </a>
          ) : null}
        </div>

        <div className="relative mt-16">
          <div
            aria-hidden="true"
            data-reveal="line"
            className="pp-origin-inline-start pointer-events-none absolute inset-x-0 top-6 hidden h-px bg-gold/50 lg:block"
          />

          <ol className="grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-8">
            {data.steps.map((step, index) => (
              <li
                key={step.number}
                data-reveal="up"
                data-reveal-delay={String(Math.min(index, 3))}
                className="group relative border-s border-gold/45 ps-10 text-start lg:border-s-0 lg:ps-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute -start-6 top-0 flex h-12 w-12 items-center justify-center rounded-full border border-gold/80 bg-primary-deep text-gold-bright transition-colors group-hover:border-gold-bright group-hover:bg-gold group-hover:text-primary-deep lg:static lg:mb-7"
                >
                  <TravelIcon name={step.icon} className="h-5 w-5" strokeWidth={1.7} />
                </span>

                <span className="font-serif text-5xl leading-none font-semibold text-gold-bright/90">
                  {step.number}
                </span>
                <h3 className="mt-5 font-serif text-xl leading-snug font-semibold text-on-primary">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-on-primary-secondary">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <TravelCredentialsBar
          stats={data.stats}
          registrationsLabel={data.registrationsLabel}
          registrations={data.registrations}
        />
      </div>
    </section>
  );
}
