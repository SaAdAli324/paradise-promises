import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getFormationIcon } from "@/lib/formation-icons";
import type { FormationHomeData } from "@/types/formation";

interface FormationServicesSectionProps {
  data: FormationHomeData["services"];
}

interface ServiceCardTone {
  card: string;
  topBar: string;
  icon: string;
  arrow: string;
  title: string;
  description: string;
  ctaRule: string;
  ctaLabel: string;
}

const SERVICE_CARD_TONES: Record<"default" | "featured", ServiceCardTone> = {
  default: {
    card: "border-border-strong/60 bg-card hover:border-primary hover:bg-primary",
    topBar: "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100",
    icon: "text-gold-text group-hover:text-gold-bright",
    arrow: "text-ink-muted group-hover:text-gold-bright",
    title: "text-primary group-hover:text-on-primary",
    description: "text-ink-secondary group-hover:text-on-primary-secondary",
    ctaRule: "scale-x-100 group-hover:scale-x-125",
    ctaLabel: "text-primary group-hover:text-gold-bright",
  },
  featured: {
    card: "border-primary bg-primary hover:border-border-strong/60 hover:bg-card",
    topBar: "scale-x-100 group-hover:scale-x-0 group-focus-visible:scale-x-0",
    icon: "text-gold-bright group-hover:text-gold-text",
    arrow: "text-gold-bright group-hover:text-ink-muted",
    title: "text-on-primary group-hover:text-primary",
    description: "text-on-primary-secondary group-hover:text-ink-secondary",
    ctaRule: "scale-x-125 group-hover:scale-x-100",
    ctaLabel: "text-gold-bright group-hover:text-primary",
  },
};

export function FormationServicesSection({
  data,
}: FormationServicesSectionProps) {
  return (
    <section id="services" aria-labelledby="services-heading" className="bg-card py-20 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div data-reveal="up" className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl text-start">
            <div className="inline-flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold-text" />
              <p className="text-[11px] font-semibold tracking-[0.24em] text-gold-text uppercase">
                {data.label}
              </p>
            </div>
            <h2
              id="services-heading"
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
            href={data.viewAllHref}
            prefetch={false}
            className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2.5 rounded-[var(--radius-xs)] bg-primary px-6 py-3 text-xs font-semibold tracking-[0.16em] text-on-primary uppercase transition-colors hover:bg-primary-hover"
          >
            <span>{data.viewAllLabel}</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-[var(--duration-fast)] group-hover:-translate-y-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-14 grid auto-rows-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {data.items.map((service, index) => {
            const Icon = getFormationIcon(service.icon);
            const tone = service.featured
              ? SERVICE_CARD_TONES.featured
              : SERVICE_CARD_TONES.default;

            return (
              <div
                key={service.href}
                data-reveal="up"
                data-reveal-delay={String(index % 3)}
                className="h-full"
              >
                <Link
                  href={service.href}
                  prefetch={false}
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-sm)] border p-8 text-start shadow-[var(--shadow-card)] transition-colors duration-[var(--duration-base)] ease-[var(--ease-standard)] motion-reduce:transition-none lg:p-9 ${tone.card}`}
                >
                  <span
                    aria-hidden="true"
                    className={`pp-origin-inline-start pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gold transition-transform duration-[var(--duration-base)] ease-[var(--ease-standard)] motion-reduce:transition-none ${tone.topBar}`}
                  />

                  <div>
                    <div className="flex items-start justify-between">
                      <Icon
                        className={`h-8 w-8 shrink-0 transition-colors lg:h-9 lg:w-9 ${tone.icon}`}
                        strokeWidth={1.65}
                        aria-hidden="true"
                      />
                      <ArrowUpRight
                        className={`h-4 w-4 transition-[transform,color] duration-[var(--duration-fast)] group-hover:-translate-y-0.5 motion-reduce:transition-none ${tone.arrow}`}
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className={`mt-7 font-serif text-2xl leading-snug font-semibold transition-colors ${tone.title}`}>
                      {service.title}
                    </h3>
                    <p className={`mt-3.5 text-sm leading-relaxed transition-colors ${tone.description}`}>
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-9 flex items-center gap-4 pt-2">
                    <span
                      aria-hidden="true"
                      className={`pp-origin-inline-start h-px w-8 bg-gold transition-transform duration-[var(--duration-base)] motion-reduce:transition-none ${tone.ctaRule}`}
                    />
                    <span className={`text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors ${tone.ctaLabel}`}>
                      {data.cardCtaLabel}
                    </span>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
