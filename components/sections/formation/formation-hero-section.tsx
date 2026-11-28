import Link from "next/link";
import { MessageCircle, ShieldCheck } from "lucide-react";
import { PlaceholderFrame } from "@/components/ui/placeholder-frame";
import { buildWhatsAppHref } from "@/config/site";
import type { FormationHomeData } from "@/types/formation";

interface FormationHeroSectionProps {
  hero: FormationHomeData["hero"];
}

export function FormationHeroSection({ hero }: FormationHeroSectionProps) {
  const whatsappHref = buildWhatsAppHref(hero.whatsappPrefillMessage);
  const isExternalWhatsApp = whatsappHref.startsWith("https://");

  const ctaClasses =
    "group inline-flex min-h-12 items-center gap-3 rounded-[var(--radius-sm)] border border-gold bg-gold px-6 py-3 text-xs font-semibold tracking-[0.15em] text-primary-deep uppercase transition-colors duration-[var(--duration-fast)] hover:border-gold-bright hover:bg-gold-bright";

  return (
    <section
      data-surface="dark"
      aria-labelledby="formation-hero-heading"
      className="relative overflow-hidden border-b border-border-gold-soft bg-primary text-on-primary transition-colors duration-[var(--duration-base)] motion-reduce:transition-none"
    >
      <div
        aria-hidden="true"
        className="pp-arch-grid pointer-events-none absolute inset-0"
      />

      <div className="pp-reveal relative z-10 mx-auto max-w-[1440px] px-5 pt-12 pb-12 sm:px-8 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="text-start lg:col-span-7">
            <div className="inline-flex items-center gap-3 border-s-2 border-gold ps-3.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rotate-45 bg-gold-bright"
              />
              <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-bright uppercase">
                {hero.label}
              </p>
            </div>

            <h1
              id="formation-hero-heading"
              className="mt-6 font-serif text-4xl leading-[1.06] font-semibold tracking-tight text-on-primary sm:text-5xl lg:text-[3.4rem]"
            >
              {hero.heading}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-on-primary-secondary sm:text-lg">
              {hero.paragraph}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              {isExternalWhatsApp ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={ctaClasses}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{hero.whatsappCtaLabel}</span>
                  <span
                    aria-hidden="true"
                    className="pp-origin-inline-start h-0.5 w-5 bg-primary-deep transition-transform duration-[var(--duration-base)] group-hover:scale-x-150 motion-reduce:transition-none"
                  />
                </a>
              ) : (
                <Link href={whatsappHref} className={ctaClasses}>
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{hero.whatsappCtaLabel}</span>
                  <span
                    aria-hidden="true"
                    className="pp-origin-inline-start h-0.5 w-5 bg-primary-deep transition-transform duration-[var(--duration-base)] group-hover:scale-x-150 motion-reduce:transition-none"
                  />
                </Link>
              )}
            </div>

            <ul className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-sm)] border border-border-gold-soft bg-border-gold-soft sm:grid-cols-3">
              {hero.trustBadges.map((badge) => (
                <li
                  key={badge}
                  className="flex items-center gap-2.5 bg-primary-deep/85 px-4 py-3.5 text-xs font-medium text-on-primary-secondary"
                >
                  <ShieldCheck
                    className="h-4 w-4 shrink-0 text-gold-bright"
                    aria-hidden="true"
                  />
                  <span>{badge}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2.5 hidden rounded-[var(--radius-lg)] border border-border-gold-soft sm:block"
            />
            <PlaceholderFrame
              label={hero.photoPlaceholderLabel}
              aspect="4/3"
              tone="dark"
              className="relative z-10 shadow-[var(--shadow-panel)]"
            />
          </div>
        </div>

        <div className="mt-14 rounded-[var(--radius-md)] border border-border-gold-soft bg-primary-deep/70 p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">
            <p className="shrink-0 border-s-2 border-gold ps-3 text-start text-[11px] font-semibold tracking-[0.2em] text-gold-bright uppercase lg:max-w-[16ch]">
              {hero.approvalsHeading}
            </p>
            <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {hero.approvalLogos.map((logoLabel) => (
                <PlaceholderFrame
                  key={logoLabel}
                  label={logoLabel}
                  aspect="logo"
                  tone="dark"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
