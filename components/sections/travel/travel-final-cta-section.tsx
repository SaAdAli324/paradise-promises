import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandIcon } from "@/components/ui/brand-icon";
import { CornerDotWave } from "@/components/ui/corner-dot-wave";
import { buildWhatsAppHref } from "@/config/site";
import type { TravelHomeData } from "@/types/travel";

interface TravelFinalCtaSectionProps {
  data: TravelHomeData["finalCta"];
}

export function TravelFinalCtaSection({ data }: TravelFinalCtaSectionProps) {
  const whatsappHref = buildWhatsAppHref(data.primaryCtaPrefill, "travel");

  return (
    <section
      id="travel-final-cta"
      data-surface="dark"
      aria-labelledby="travel-final-cta-heading"
      className="relative overflow-hidden bg-primary py-16 text-on-primary lg:py-20"
    >
      <CornerDotWave position="top-start" />
      <CornerDotWave position="bottom-end" />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <span className="font-mono text-xs tracking-[0.18em] text-gold-bright uppercase">
          {data.eyebrow}
        </span>
        <h2
          id="travel-final-cta-heading"
          className="mt-3 font-serif text-3xl font-semibold sm:text-4xl lg:text-5xl"
        >
          {data.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-on-primary/85 sm:text-base">
          {data.summary}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {whatsappHref.startsWith("https://") ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-[var(--radius-pill)] bg-gold px-7 py-3 text-sm font-semibold text-primary transition-colors hover:bg-gold-bright"
            >
              <BrandIcon name="whatsapp" className="h-4 w-4" />
              <span>{data.primaryCtaLabel}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </a>
          ) : null}

          <Link
            href={data.secondaryCtaHref}
            prefetch={false}
            className="inline-flex min-h-12 items-center gap-2 rounded-[var(--radius-pill)] border border-gold-bright/50 px-7 py-3 text-sm font-semibold text-on-primary transition-colors hover:border-gold-bright hover:bg-primary-hover"
          >
            <span>{data.secondaryCtaLabel}</span>
          </Link>
        </div>

        <p className="mt-6 font-mono text-xs tracking-[0.12em] text-gold-bright/90 uppercase">
          {data.officeHoursNote}
        </p>
      </div>
    </section>
  );
}
