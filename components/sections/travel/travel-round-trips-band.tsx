import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandIcon } from "@/components/ui/brand-icon";
import { buildWhatsAppHref } from "@/config/site";
import type { TravelRoundTripCard } from "@/types/travel";

interface TravelRoundTripsBandProps {
  heading: string;
  intro: string;
  items: readonly TravelRoundTripCard[];
}

export function TravelRoundTripsBand({
  heading,
  intro,
  items,
}: TravelRoundTripsBandProps) {
  return (
    <div className="mt-16 border-t border-gold/30 pt-14">
      <div className="mb-8 flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-on-primary sm:text-3xl">
            {heading}
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-on-primary-secondary">
            {intro}
          </p>
        </div>
        <Link
          href="/travel/round-trips"
          prefetch={false}
          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-gold-bright uppercase transition-colors hover:text-on-primary"
        >
          <span>Compare all packages</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {items.map((card) => {
          const whatsappHref = buildWhatsAppHref(card.whatsappPrefill, "travel");
          const featured = Boolean(card.featured);
          return (
            <article
              key={card.id}
              data-surface={featured ? undefined : "dark"}
              className={`flex flex-col justify-between rounded-[var(--radius-md)] border-t-[3px] border-t-gold p-6 ${
                featured
                  ? "bg-page text-ink shadow-[var(--shadow-panel)]"
                  : "border border-gold/30 bg-primary-deep/75 text-on-primary"
              }`}
            >
              <div>
                <span
                  className={`font-mono text-[11px] tracking-[0.16em] uppercase ${
                    featured ? "text-gold-text" : "text-gold-bright"
                  }`}
                >
                  {card.code}
                </span>
                <h4
                  className={`mt-2 font-serif text-xl font-semibold ${
                    featured ? "text-primary" : "text-on-primary"
                  }`}
                >
                  <Link href={card.href} prefetch={false}>
                    {card.title}
                  </Link>
                </h4>
                <p
                  className={`mt-2 font-mono text-xs ${
                    featured ? "text-primary" : "text-gold-bright"
                  }`}
                >
                  {card.routeLine}
                </p>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    featured ? "text-ink-secondary" : "text-on-primary-secondary"
                  }`}
                >
                  {card.description}
                </p>
              </div>

              {whatsappHref.startsWith("https://") ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 inline-flex min-h-10 w-fit items-center gap-1.5 rounded-[var(--radius-pill)] px-4 py-2 text-xs font-semibold transition-colors ${
                    featured
                      ? "bg-primary text-on-primary hover:bg-primary-hover"
                      : "border border-gold/50 text-gold-bright hover:bg-gold hover:text-primary-deep"
                  }`}
                >
                  <BrandIcon name="whatsapp" className="h-3.5 w-3.5" />
                  <span>Request package quote</span>
                </a>
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}
