import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { TravelFinalCtaSection } from "@/components/sections/travel/travel-final-cta-section";
import { TravelPageHero } from "@/components/sections/travel/travel-page-hero";
import { BrandIcon } from "@/components/ui/brand-icon";
import { PageTransition } from "@/components/ui/page-transition";
import { buildWhatsAppHref, siteConfig } from "@/config/site";
import { travelCategoryHeroes } from "@/content/travel/category-heroes";
import { travelCitiesCoverage } from "@/content/travel/routes-and-cities-data";
import { travelHomeSections } from "@/content/travel/travel-home-sections";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "City-Wise Transport Coverage — Paradise Promises Travels & Tours",
  description:
    "Private chauffeur coverage across Makkah, Madinah, Jeddah, Taif, and Badr for airports, Haram hotels, Haramain Rail stations, and Ziyarat.",
  canonicalPath: "/travel/cities",
});

export default function TravelCitiesPage() {
  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.groupName, path: "/" },
      { name: "Travels & Tours", path: "/travel" },
      { name: "City-Wise Services", path: "/travel/cities" },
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
          { label: "City-Wise Services" },
        ]}
        eyebrow="Regional Coverage"
        title="City-Wise Private Transport Across the Hejaz"
        summary="Dedicated pickup and drop-off coordination across Makkah, Madinah, Jeddah, Taif, and Badr."
        whatsappPrefill="Assalam-o-Alaikum Paradise Promises Travels & Tours, I need city-wise transport coverage details."
        backgroundImage={travelCategoryHeroes.services}
      />

      <section className="bg-page py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 text-start sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {travelCitiesCoverage.map((hub) => {
              const whatsappHref = buildWhatsAppHref(hub.whatsappPrefill, "travel");
              return (
                <article
                  key={hub.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-[var(--radius-md)] border border-border-gold-soft border-t-[3px] border-t-gold bg-card shadow-[var(--shadow-card)]"
                >
                  <div>
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src={hub.image}
                        alt={hub.imageAlt}
                        fill
                        sizes="(max-width: 767px) 100vw, 50vw"
                        placeholder="blur"
                        className="object-cover transition-transform duration-[var(--duration-slow)] group-hover:scale-105 motion-reduce:transition-none"
                      />
                    </div>
                    <div className="p-7 pb-0">
                      <div className="flex items-center gap-2 text-gold-text">
                        <MapPin className="h-4 w-4" aria-hidden="true" />
                        <span className="font-mono text-xs tracking-[0.14em] uppercase">
                          {hub.eyebrow}
                        </span>
                      </div>
                      <h2 className="mt-2 font-serif text-2xl font-semibold text-primary">
                        {hub.city}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                        {hub.summary}
                      </p>
                      <ul className="mt-4 list-disc space-y-1.5 ps-5 text-sm text-ink">
                        {hub.pickupPoints.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mx-7 mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border-gold-soft py-4">
                    <div className="flex flex-wrap gap-3">
                      {hub.popularLinks.map((lnk) => (
                        <Link
                          key={lnk.href}
                          href={lnk.href}
                          prefetch={false}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-gold-text"
                        >
                          <span>{lnk.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>

                    {whatsappHref.startsWith("https://") ? (
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-text hover:text-primary"
                      >
                        <BrandIcon name="whatsapp" className="h-3.5 w-3.5" />
                        <span>Quote {hub.city}</span>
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
