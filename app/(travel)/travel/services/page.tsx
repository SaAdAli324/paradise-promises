import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TravelFinalCtaSection } from "@/components/sections/travel/travel-final-cta-section";
import { TravelIcon } from "@/components/sections/travel/travel-icon";
import { TravelPageHero } from "@/components/sections/travel/travel-page-hero";
import { BrandIcon } from "@/components/ui/brand-icon";
import { PageTransition } from "@/components/ui/page-transition";
import { buildWhatsAppHref, siteConfig } from "@/config/site";
import { travelCategoryHeroes } from "@/content/travel/category-heroes";
import { getAllTravelServices } from "@/content/travel/services-data";
import { travelHomeSections } from "@/content/travel/travel-home-sections";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Umrah & Private Transport Services in Saudi Arabia — Paradise Promises Travels & Tours",
  description:
    "Explore private airport transfers, Makkah–Madinah inter-city rides, Haramain Rail pickups, Ziyarat tours, Umrah guides, and group coaches across Saudi Arabia.",
  canonicalPath: "/travel/services",
});

export default function TravelServicesIndexPage() {
  const services = getAllTravelServices();
  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.groupName, path: "/" },
      { name: "Travels & Tours", path: "/travel" },
      { name: "Services", path: "/travel/services" },
    ]),
  ]).replace(/</g, "\\u003c");

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <TravelPageHero
        breadcrumbs={[
          { label: "Travels & Tours", href: "/travel" },
          { label: "Services" },
        ]}
        eyebrow="Ground Transport Directory"
        title="Private Umrah & Saudi Transport Services"
        summary="Dedicated private vehicles, flight-tracked airport pickups, Haramain station connections, Ziyarat tours, and pilgrim support across Saudi Arabia."
        whatsappPrefill="Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like information on your private transport services."
        backgroundImage={travelCategoryHeroes.services}
      />

      <section className="bg-page py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 text-start sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const whatsappHref = buildWhatsAppHref(service.whatsappPrefill, "travel");
              return (
                <article
                  key={service.slug}
                  className="group flex flex-col justify-between overflow-hidden rounded-[var(--radius-md)] border border-border-gold-soft border-t-[3px] border-t-gold bg-card shadow-[var(--shadow-card)]"
                >
                  <div>
                    <Link
                      href={`/travel/services/${service.slug}`}
                      prefetch={false}
                      className="relative block aspect-[4/3] w-full overflow-hidden"
                    >
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        placeholder="blur"
                        className="object-cover transition-transform duration-[var(--duration-slow)] group-hover:scale-105 motion-reduce:transition-none"
                      />
                    </Link>
                    <div className="p-6 pb-0">
                      <div className="flex items-center gap-2 text-gold-text">
                        <TravelIcon name={service.icon} className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                        <span className="font-mono text-[11px] tracking-[0.14em] uppercase">
                          {service.eyebrow}
                        </span>
                      </div>
                      <h2 className="mt-2 font-serif text-xl font-semibold text-primary">
                        <Link
                          href={`/travel/services/${service.slug}`}
                          prefetch={false}
                          className="hover:text-gold-text"
                        >
                          {service.title}
                        </Link>
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        {service.shortSummary}
                      </p>
                    </div>
                  </div>

                  <div className="mx-6 mt-5 flex items-center justify-between border-t border-border-gold-soft py-4">
                    <Link
                      href={`/travel/services/${service.slug}`}
                      prefetch={false}
                      className="inline-flex items-center gap-1 text-xs font-semibold tracking-[0.1em] text-primary uppercase hover:text-gold-text"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    {whatsappHref.startsWith("https://") ? (
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-text hover:text-primary"
                      >
                        <BrandIcon name="whatsapp" className="h-3.5 w-3.5" />
                        <span>Quote</span>
                      </a>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <TravelFinalCtaSection data={travelHomeSections.finalCta} />
    </PageTransition>
  );
}
