import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandIcon } from "@/components/ui/brand-icon";
import { CornerDotWave } from "@/components/ui/corner-dot-wave";
import { buildWhatsAppHref } from "@/config/site";
import type { TravelHomeData } from "@/types/travel";

interface TravelFleetSectionProps {
  data: TravelHomeData["fleetChapter"];
}

const FLEET_CARD_TONES = {
  featured: {
    card: "border-primary bg-primary text-on-primary shadow-[var(--shadow-panel)] hover:bg-page hover:text-ink",
    category: "text-gold-bright group-hover:text-gold-text",
    title: "text-on-primary group-hover:text-primary",
    hint: "text-on-primary-secondary group-hover:text-ink-secondary",
    quote: "text-gold-bright group-hover:text-primary",
    rule: "border-gold/35 group-hover:border-border-gold-soft",
  },
  default: {
    card: "border-border-gold-soft bg-page text-ink shadow-[var(--shadow-card)] hover:border-primary hover:bg-primary hover:text-on-primary",
    category: "text-gold-text group-hover:text-gold-bright",
    title: "text-ink group-hover:text-on-primary",
    hint: "text-ink-secondary group-hover:text-on-primary-secondary",
    quote: "text-primary group-hover:text-gold-bright",
    rule: "border-border-gold-soft group-hover:border-gold/35",
  },
} as const;

export function TravelFleetSection({ data }: TravelFleetSectionProps) {
  return (
    <section
      id="chapter-fleet"
      aria-labelledby="travel-fleet-heading"
      className="relative overflow-hidden bg-card pt-8 pb-20 lg:pt-12 lg:pb-28"
    >
      <CornerDotWave position="bottom-end" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 text-start sm:px-8 lg:px-12">
        <div className="mb-12 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal="up">
            <div className="inline-flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold-text" />
              <span className="font-mono text-xs tracking-[0.18em] text-gold-text uppercase">
                {data.chapterLabel}
              </span>
            </div>
            <h2
              id="travel-fleet-heading"
              className="mt-4 font-serif text-3xl font-semibold text-primary sm:text-4xl lg:text-[2.75rem]"
            >
              {data.heading}
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-end" data-reveal="up">
            <p className="text-sm leading-relaxed text-ink-secondary">
              {data.summary}
            </p>
            <Link
              href={data.viewAllHref}
              prefetch={false}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-primary uppercase transition-colors hover:text-gold-text"
            >
              <span>{data.viewAllLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data.items.map((item, index) => {
            const whatsappHref = buildWhatsAppHref(item.whatsappPrefill, "travel");
            const tone = item.featured
              ? FLEET_CARD_TONES.featured
              : FLEET_CARD_TONES.default;
            return (
              <article
                key={item.id}
                data-reveal="up"
                data-reveal-delay={String((index % 4) + 1)}
                className={`group flex flex-col justify-between rounded-[var(--radius-md)] border p-4 transition-colors duration-[var(--duration-base)] ${tone.card}`}
              >
                <div>
                  <Link
                    href={item.href}
                    prefetch={false}
                    className="relative block aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-sm)]"
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                      placeholder="blur"
                      className="object-cover transition-transform duration-[var(--duration-slow)] group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </Link>
                  <span className={`mt-4 block font-mono text-[11px] tracking-[0.14em] uppercase transition-colors ${tone.category}`}>
                    {item.category}
                  </span>
                  <h3 className={`mt-1.5 font-serif text-xl font-semibold transition-colors ${tone.title}`}>
                    <Link href={item.href} prefetch={false}>
                      {item.title}
                    </Link>
                  </h3>
                  <p className={`mt-1.5 text-xs leading-relaxed transition-colors ${tone.hint}`}>
                    {item.capacityHint}
                  </p>
                </div>

                {whatsappHref.startsWith("https://") ? (
                  <div className={`mt-4 border-t pt-3.5 transition-colors ${tone.rule}`}>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${tone.quote}`}
                    >
                      <BrandIcon name="whatsapp" className="h-3.5 w-3.5" />
                      <span>Request quote</span>
                    </a>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
