import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { TravelRoundTripsBand } from "@/components/sections/travel/travel-round-trips-band";
import { buildWhatsAppHref } from "@/config/site";
import type { TravelHomeData } from "@/types/travel";

interface TravelRoutesSectionProps {
  data: TravelHomeData["routesChapter"];
}

export function TravelRoutesSection({ data }: TravelRoutesSectionProps) {
  const chapterQuoteHref = buildWhatsAppHref(data.primaryCtaPrefill, "travel");

  return (
    <section
      id="chapter-routes"
      data-surface="dark"
      aria-labelledby="travel-routes-heading"
      className="relative overflow-x-clip border-y border-border-gold-soft bg-primary py-20 text-on-primary lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <Image
          src={data.backgroundImage}
          alt=""
          fill
          sizes="100vw"
          placeholder="blur"
          className="object-cover object-center opacity-20"
        />
        <div className="absolute inset-0 bg-linear-to-b from-primary/85 via-primary/75 to-primary-deep/92" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 text-start sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start" data-reveal="up">
            <div className="flex items-center gap-3 leading-none">
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              <span className="font-mono text-xs tracking-[0.18em] text-gold-bright uppercase">
                {data.chapterLabel}
              </span>
            </div>
            <h2
              id="travel-routes-heading"
              className="mt-4 font-serif text-3xl font-semibold text-on-primary sm:text-4xl lg:text-[2.75rem]"
            >
              {data.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-on-primary-secondary">
              {data.summary}
            </p>

            <div className="mt-7 flex flex-col items-start gap-3.5">
              {chapterQuoteHref.startsWith("https://") ? (
                <a
                  href={chapterQuoteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-gold-bright transition-colors hover:text-on-primary"
                >
                  <span>{data.primaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </a>
              ) : null}

              <Link
                href={data.allRoutesHref}
                prefetch={false}
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-on-primary-muted uppercase transition-colors hover:text-gold-bright"
              >
                <span>{data.allRoutesLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div
            data-reveal="up"
            className="divide-y divide-gold/30 border-y border-gold/30 lg:col-span-8"
          >
            {data.ledgerItems.map((item) => {
              const whatsappHref = buildWhatsAppHref(item.whatsappPrefill, "travel");
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <span className="font-mono text-xs tracking-[0.12em] text-gold-bright uppercase">
                      {item.code}
                    </span>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-on-primary sm:text-2xl">
                      <Link
                        href={item.href}
                        prefetch={false}
                        className="transition-colors hover:text-gold-bright"
                      >
                        {item.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-on-primary-secondary sm:text-sm">
                      {item.description}
                    </p>
                  </div>

                  {whatsappHref.startsWith("https://") ? (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-[var(--radius-pill)] border border-gold/70 px-5 py-2 text-xs font-semibold text-gold-bright transition-colors hover:bg-gold hover:text-primary-deep"
                    >
                      {item.ctaLabel}
                    </a>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        <TravelRoundTripsBand
          heading={data.roundTripsHeading}
          intro={data.roundTripsIntro}
          items={data.roundTrips}
        />
      </div>
    </section>
  );
}
