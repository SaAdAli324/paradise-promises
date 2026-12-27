import Image from "next/image";
import { TravelBoardingPass } from "@/components/sections/travel/travel-boarding-pass";
import { BrandIcon } from "@/components/ui/brand-icon";
import { buildWhatsAppHref } from "@/config/site";
import type { TravelBoardingPassData, TravelHeroData } from "@/types/travel";

interface TravelHeroSectionProps {
  hero: TravelHeroData;
  boardingPass: TravelBoardingPassData;
}

/** Hybrid widescreen hero: full-bleed bright Hejaz horizon with Option 2 gold-emerald twin arches and straddling Boarding Pass. */
export function TravelHeroSection({
  hero,
  boardingPass,
}: TravelHeroSectionProps) {
  const whatsappHref = buildWhatsAppHref(hero.primaryCtaPrefill, "travel");

  return (
    <section aria-labelledby="travel-hero-heading" className="relative bg-card">
      <div className="relative overflow-hidden border-b border-border-gold-soft bg-page pt-10 pb-28 sm:pt-12 sm:pb-32 lg:pt-14 lg:pb-36">
        <Image
          src={hero.backdropImage}
          alt={hero.backdropAlt}
          fill
          sizes="100vw"
          placeholder="blur"
          preload
          fetchPriority="high"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-r from-page/95 via-page/80 to-page/30 rtl:bg-linear-to-l"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-page/45 via-transparent to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 text-start lg:col-span-6">
              <div className="inline-flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-10 bg-gold" />
                <span className="text-xs font-semibold tracking-[0.18em] text-gold-text uppercase">
                  {hero.pedigreeLabel}
                </span>
              </div>

              <h1
                id="travel-hero-heading"
                className="font-serif text-4xl leading-[1.06] font-semibold tracking-[-0.02em] text-ink sm:text-5xl xl:text-[3.75rem]"
              >
                <span>{hero.headlineLead}</span>{" "}
                <span className="font-medium italic text-primary">
                  {hero.headlineAccent}
                </span>{" "}
                <span>{hero.headlineTail}</span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed font-medium text-ink sm:text-[17px]">
                {hero.paragraph}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                {whatsappHref.startsWith("https://") ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center gap-2 rounded-[var(--radius-pill)] bg-primary px-7 py-3.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-hover"
                  >
                    <BrandIcon name="whatsapp" className="h-4 w-4 text-gold-bright" />
                    <span>{hero.primaryCtaLabel}</span>
                  </a>
                ) : null}

                <a
                  href={hero.secondaryCtaHref}
                  className="inline-flex min-h-12 items-center rounded-[var(--radius-pill)] border border-primary/70 bg-card/90 px-7 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-primary-tint"
                >
                  {hero.secondaryCtaLabel} ↓
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 border-t border-gold/55 pt-5 font-mono text-xs text-ink">
                {hero.proofItems.map((item, index) => (
                  <span key={item} className="inline-flex items-center gap-3.5">
                    {index > 0 ? (
                      <span aria-hidden="true" className="text-gold-text">
                        ·
                      </span>
                    ) : null}
                    <span className={index === 0 ? "font-semibold text-primary" : undefined}>
                      {item}
                    </span>
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-12 items-end gap-4 sm:gap-6 lg:col-span-6">
              <div className="col-span-7 rounded-t-full rounded-b-[var(--radius-lg)] border-2 border-gold bg-primary-deep p-2 shadow-[var(--shadow-panel)]">
                <div className="relative h-[280px] w-full overflow-hidden rounded-t-full rounded-b-[var(--radius-md)] sm:h-[380px] lg:h-[430px]">
                  <Image
                    src={hero.primaryArchImage}
                    alt={hero.primaryArchAlt}
                    fill
                    sizes="(max-width: 1023px) 58vw, 28vw"
                    placeholder="blur"
                    preload
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="col-span-5 rounded-t-full rounded-b-[var(--radius-lg)] border-2 border-gold bg-primary-deep p-2 shadow-[var(--shadow-panel)]">
                <div className="relative h-[210px] w-full overflow-hidden rounded-t-full rounded-b-[var(--radius-md)] sm:h-[295px] lg:h-[335px]">
                  <Image
                    src={hero.secondaryArchImage}
                    alt={hero.secondaryArchAlt}
                    fill
                    sizes="(max-width: 1023px) 40vw, 20vw"
                    placeholder="blur"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-20 mx-auto -mt-20 max-w-[1440px] px-5 pb-10 sm:-mt-24 sm:px-8 sm:pb-12 lg:-mt-28 lg:px-12">
        <TravelBoardingPass data={boardingPass} />
      </div>
    </section>
  );
}
