import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { BrandIcon } from "@/components/ui/brand-icon";
import { FormationHeroAuthoritiesPanel } from "@/components/sections/formation/formation-hero-authorities-panel";
import { FormationHeroBackground } from "@/components/sections/formation/formation-hero-background";
import { buildWhatsAppHref } from "@/config/site";
import type { FormationHomeData } from "@/types/formation";

interface FormationHeroSectionProps {
  hero: FormationHomeData["hero"];
}

export function FormationHeroSection({ hero }: FormationHeroSectionProps) {
  const whatsappHref = buildWhatsAppHref(
    hero.whatsappPrefillMessage,
    "formation"
  );
  const isExternalWhatsApp = whatsappHref.startsWith("https://");

  const primaryCtaClasses =
    "group inline-flex min-h-[3.25rem] items-center gap-3 rounded-[var(--radius-xs)] bg-gold px-8 py-4 text-[13px] font-semibold tracking-[0.16em] text-primary-deep uppercase transition-colors duration-[var(--duration-fast)] hover:bg-gold-bright";

  return (
    <section
      data-surface="dark"
      aria-labelledby="formation-hero-heading"
      className="relative flex flex-col text-on-primary lg:min-h-[calc(100svh-7.375rem)]"
    >
      {hero.slides.length > 0 ? (
        <FormationHeroBackground slides={hero.slides} />
      ) : null}

      <div className="pp-reveal relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 items-center px-5 pt-12 pb-6 sm:px-8 lg:pt-10 lg:pb-6">
        <div className="max-w-[49rem] text-start">
          <div className="inline-flex items-center gap-3.5">
            <span aria-hidden="true" className="h-px w-11 bg-gold" />
            <p className="text-xs font-semibold tracking-[0.26em] text-gold-bright uppercase">
              {hero.label}
            </p>
          </div>

          <h1
            id="formation-hero-heading"
            className="mt-7 font-serif text-4xl leading-[1.06] font-semibold tracking-[-0.02em] text-on-primary sm:text-5xl lg:text-[4rem] xl:text-[4.6rem]"
          >
            {hero.heading}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-[1.68] text-on-primary-secondary sm:text-lg xl:text-[1.1875rem]">
            {hero.paragraph}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            {isExternalWhatsApp ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={primaryCtaClasses}
              >
                <BrandIcon name="whatsapp" className="h-[18px] w-[18px]" />
                <span>{hero.whatsappCtaLabel}</span>
                <span
                  aria-hidden="true"
                  className="pp-origin-inline-start h-0.5 w-5 bg-primary-deep transition-transform duration-[var(--duration-base)] group-hover:scale-x-150 motion-reduce:transition-none"
                />
              </a>
            ) : (
              <Link href={whatsappHref} className={primaryCtaClasses}>
                <BrandIcon name="whatsapp" className="h-[18px] w-[18px]" />
                <span>{hero.whatsappCtaLabel}</span>
              </Link>
            )}

            {hero.secondaryCtaLabel && hero.secondaryCtaHref ? (
              <Link
                href={hero.secondaryCtaHref}
                className="group inline-flex min-h-[3.25rem] items-center gap-2 border-b border-border-white-soft pb-1 text-[13px] font-semibold tracking-[0.16em] text-on-primary uppercase transition-colors hover:border-gold-bright hover:text-gold-bright"
              >
                <span>{hero.secondaryCtaLabel}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-[var(--duration-fast)] group-hover:-translate-y-0.5 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </Link>
            ) : null}
          </div>

          <ul className="mt-11 grid grid-cols-1 gap-4 border-t border-border-white-soft/45 pt-6 sm:grid-cols-3 sm:gap-7">
            {hero.trustBadges.map((badge) => (
              <li
                key={badge}
                className="flex items-start gap-2.5 text-sm leading-snug font-medium text-on-primary"
              >
                <ShieldCheck
                  className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gold-bright"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{badge}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-3.5 text-start sm:px-8">
        <div className="inline-flex items-center gap-3">
          <span aria-hidden="true" className="h-px w-8 bg-gold" />
          <p className="text-[11px] font-semibold tracking-[0.24em] text-gold-bright uppercase">
            {hero.approvalsHeading}
          </p>
        </div>
      </div>

      <div className="relative z-10 bg-linear-to-b from-transparent from-15% to-card to-15% lg:from-40% lg:to-40%">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <FormationHeroAuthoritiesPanel portals={hero.authorityPortals} />
        </div>
      </div>
    </section>
  );
}
