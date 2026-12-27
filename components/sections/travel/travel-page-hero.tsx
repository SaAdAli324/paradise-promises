import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandIcon } from "@/components/ui/brand-icon";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { buildWhatsAppHref } from "@/config/site";
import heroPanoramicHejaz from "@/public/images/travel/hero-panoramic-hejaz.jpg";
import type { BreadcrumbLinkItem } from "@/types/common";

interface TravelPageHeroProps {
  breadcrumbs: readonly BreadcrumbLinkItem[];
  eyebrow: string;
  title: string;
  summary: string;
  whatsappPrefill: string;
  ctaLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  backgroundImage?: StaticImageData;
}

/** Editorial bright daylight architectural hero for inner Travel pages (matching FormationPageHero scrim style). */
export function TravelPageHero({
  breadcrumbs,
  eyebrow,
  title,
  summary,
  whatsappPrefill,
  ctaLabel = "Request Quote on WhatsApp",
  secondaryHref = "/travel/contact",
  secondaryLabel = "Open Booking Form",
  backgroundImage,
}: TravelPageHeroProps) {
  const photo = backgroundImage ?? heroPanoramicHejaz;
  const whatsappHref = buildWhatsAppHref(whatsappPrefill, "travel");

  return (
    <section
      data-surface="dark"
      aria-labelledby="travel-page-hero-title"
      className="relative overflow-hidden border-b border-border-gold-soft/60 bg-primary-deep text-on-primary"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src={photo}
          alt=""
          fill
          preload
          sizes="100vw"
          placeholder="blur"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-seal/55 lg:hidden" />
        <div className="absolute inset-0 hidden bg-linear-to-r from-seal/74 from-0% via-seal/40 via-52% to-seal/15 to-85% lg:block rtl:bg-linear-to-l" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-14 text-start sm:px-8 sm:py-18 lg:px-12 lg:py-24">
        <Breadcrumbs items={breadcrumbs} surface="dark" />

        <div className="mt-7 max-w-3xl">
          <div className="flex items-center gap-3 leading-none">
            <span aria-hidden="true" className="h-px w-9 bg-gold" />
            <span className="font-mono text-xs tracking-[0.2em] text-gold-bright uppercase">
              {eyebrow}
            </span>
          </div>

          <h1
            id="travel-page-hero-title"
            className="mt-5 font-serif text-3xl leading-[1.08] font-semibold tracking-[-0.02em] text-on-primary sm:text-5xl lg:text-[3.35rem]"
          >
            {title}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-on-primary-secondary sm:text-lg">
            {summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {whatsappHref.startsWith("https://") ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-[var(--radius-pill)] bg-gold px-7 py-3 text-sm font-semibold text-primary-deep transition-colors hover:bg-gold-bright"
              >
                <BrandIcon name="whatsapp" className="h-4 w-4" />
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </a>
            ) : null}

            <Link
              href={secondaryHref}
              prefetch={false}
              className="inline-flex min-h-12 items-center rounded-[var(--radius-pill)] border border-border-white-soft/70 bg-primary-deep/45 px-7 py-3 text-sm font-semibold text-on-primary transition-colors hover:border-gold-bright hover:bg-primary-deep/75"
            >
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
