import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { TravelZiyaratCard } from "@/components/sections/travel/travel-ziyarat-card";
import { BrandIcon } from "@/components/ui/brand-icon";
import { buildWhatsAppHref } from "@/config/site";
import type { TravelHomeData } from "@/types/travel";

interface TravelZiyaratSectionProps {
  data: TravelHomeData["ziyaratChapter"];
}

export function TravelZiyaratSection({ data }: TravelZiyaratSectionProps) {
  const [leadDestination, ...sideDestinations] = data.destinations;
  const quoteHref = buildWhatsAppHref(data.primaryCtaPrefill, "travel");

  return (
    <section
      id="chapter-ziyarat"
      aria-labelledby="travel-ziyarat-heading"
      className="bg-page py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 text-start sm:px-8 lg:px-12">
        <div className="mb-12 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal="up">
            <div className="inline-flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold-text" />
              <span className="font-mono text-xs tracking-[0.18em] text-gold-text uppercase">
                {data.chapterLabel}
              </span>
            </div>
            <h2
              id="travel-ziyarat-heading"
              className="mt-4 font-serif text-3xl font-semibold text-primary sm:text-4xl lg:text-[2.75rem]"
            >
              {data.heading}
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-end" data-reveal="up">
            <p className="text-sm leading-relaxed text-ink-secondary">
              {data.summary}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-5 lg:justify-end">
              {quoteHref.startsWith("https://") ? (
                <a
                  href={quoteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-primary uppercase transition-colors hover:text-gold-text"
                >
                  <BrandIcon name="whatsapp" className="h-3.5 w-3.5 text-gold-text" />
                  <span>{data.primaryCtaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                </a>
              ) : null}
              <Link
                href={data.viewAllHref}
                prefetch={false}
                className="inline-flex items-center gap-1 text-xs font-semibold tracking-[0.12em] text-ink-muted uppercase transition-colors hover:text-primary"
              >
                <span>{data.viewAllLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {leadDestination ? (
            <TravelZiyaratCard destination={leadDestination} variant="lead" />
          ) : null}

          <div className="flex flex-col gap-6 lg:col-span-5">
            {sideDestinations.map((dest, index) => (
              <TravelZiyaratCard
                key={dest.id}
                destination={dest}
                variant="side"
                revealDelay={index + 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
