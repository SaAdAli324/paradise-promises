import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandIcon } from "@/components/ui/brand-icon";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { buildWhatsAppHref } from "@/config/site";
import heroRiyadhDaylight from "@/public/images/formation/hero-riyadh-daylight.jpg";
import type {
  BreadcrumbLinkItem,
  FormationPageHeroData,
} from "@/types/formation-pages";

interface FormationPageHeroProps {
  hero: FormationPageHeroData;
  breadcrumbs: readonly BreadcrumbLinkItem[];
}

/** Editorial daylight architectural hero for inner Paradise Formations pages. */
export function FormationPageHero({
  hero,
  breadcrumbs,
}: FormationPageHeroProps) {
  const photo = hero.backgroundPhoto ?? heroRiyadhDaylight;
  const ctaLabel = hero.ctaLabel ?? "Book a consultation";
  const ctaHref = hero.ctaHref ?? "/formation/contact";
  const whatsappHref = hero.whatsappPrefill
    ? buildWhatsAppHref(hero.whatsappPrefill, "formation")
    : buildWhatsAppHref(
        `Hello Paradise Promises, I have an inquiry regarding ${hero.title}.`,
        "formation"
      );
  const showWhatsApp =
    hero.whatsappLabel !== undefined
      ? Boolean(hero.whatsappLabel) && whatsappHref.startsWith("https://")
      : whatsappHref.startsWith("https://");

  return (
    <section
      data-surface="dark"
      aria-labelledby="page-hero-heading"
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

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-18 lg:py-24">
        <Breadcrumbs items={breadcrumbs} surface="dark" />

        <div className="mt-7 max-w-3xl text-start">
          <div className="inline-flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-9 bg-gold" />
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-bright uppercase">
              {hero.eyebrow}
            </p>
          </div>

          <h1
            id="page-hero-heading"
            className="mt-5 font-serif text-3xl leading-[1.08] font-semibold tracking-[-0.02em] text-on-primary sm:text-5xl lg:text-[3.35rem]"
          >
            {hero.title}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-on-primary-secondary sm:text-lg">
            {hero.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href={ctaHref}
              className="group inline-flex min-h-12 items-center gap-2.5 rounded-[var(--radius-xs)] bg-gold px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-primary-deep uppercase transition-colors hover:bg-gold-bright"
            >
              <span>{ctaLabel}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-[var(--duration-fast)] group-hover:-translate-y-0.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </Link>

            {showWhatsApp ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 border-b border-border-white-soft pb-1 text-xs font-semibold tracking-[0.16em] text-on-primary uppercase transition-colors hover:border-gold-bright hover:text-gold-bright"
              >
                <BrandIcon name="whatsapp" className="h-[18px] w-[18px] text-gold-bright" />
                <span>{hero.whatsappLabel ?? "Chat on WhatsApp"}</span>
              </a>
            ) : null}
          </div>

          {hero.metaPills && hero.metaPills.length > 0 ? (
            <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-border-white-soft/40 pt-6 sm:grid-cols-3 sm:gap-6">
              {hero.metaPills.map((pill) => (
                <div key={pill.label}>
                  <dt className="text-[11px] font-semibold tracking-[0.18em] text-gold-bright uppercase">
                    {pill.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-on-primary">
                    {pill.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </div>
    </section>
  );
}
