import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { travelPartnerLogos } from "@/content/travel/partner-logos-data";

interface TravelPartnerLogosSectionProps {
  surface?: "page" | "subtle";
  showPartnersLink?: boolean;
}

export function TravelPartnerLogosSection({
  surface = "page",
  showPartnersLink = false,
}: TravelPartnerLogosSectionProps) {
  return (
    <section
      id="travel-partners-logos"
      aria-labelledby="travel-partners-logos-heading"
      className={`border-t border-border-gold-soft py-16 lg:py-24 ${
        surface === "subtle" ? "bg-subtle" : "bg-page"
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 text-start sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div data-reveal="up" className="max-w-2xl">
            <div className="flex items-center gap-3 leading-none">
              <span aria-hidden="true" className="h-px w-8 bg-gold-text" />
              <span className="font-mono text-xs tracking-[0.18em] text-gold-text uppercase">
                B2B Agency Network
              </span>
            </div>
            <h2
              id="travel-partners-logos-heading"
              className="mt-4 font-serif text-3xl font-semibold text-primary sm:text-4xl"
            >
              Trusted by Partner Travel Agencies
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              Travel and Umrah agencies partnering with Paradise Promises Travels &amp; Tours for private Saudi ground transport.
            </p>
          </div>

          {showPartnersLink ? (
            <Link
              href="/travel/partners"
              prefetch={false}
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-primary uppercase transition-colors hover:text-gold-text"
            >
              <span>Explore B2B Agency Desk</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {travelPartnerLogos.map((partner, index) => (
            <article
              key={partner.id}
              data-reveal="up"
              data-reveal-delay={String((index % 4) + 1)}
              className="flex flex-col justify-between rounded-[var(--radius-md)] border border-border-gold-soft border-t-[3px] border-t-gold bg-card p-5 shadow-[var(--shadow-card)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-xs)] bg-card">
                <Image
                  src={partner.logo}
                  alt={partner.alt}
                  fill
                  sizes="(max-width: 639px) 92vw, (max-width: 1023px) 44vw, 22vw"
                  className={
                    partner.trimEdge
                      ? "scale-[1.06] object-contain p-1"
                      : "object-contain p-2"
                  }
                />
              </div>

              <div className="mt-4 border-t border-border-gold-soft pt-3.5">
                <h3 className="font-serif text-base font-semibold text-primary">
                  {partner.name}
                </h3>
                <p className="mt-0.5 text-xs text-ink-muted">
                  {partner.category}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
