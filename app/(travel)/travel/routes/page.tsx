import type { Metadata } from "next";
import Image from "next/image";
import { TravelFinalCtaSection } from "@/components/sections/travel/travel-final-cta-section";
import { TravelPageHero } from "@/components/sections/travel/travel-page-hero";
import { TravelRoutesDirectory } from "@/components/sections/travel/travel-routes-directory";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import { travelCategoryHeroes } from "@/content/travel/category-heroes";
import { travelRouteGroups } from "@/content/travel/routes-and-cities-data";
import { travelHomeSections } from "@/content/travel/travel-home-sections";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import archVipArrival from "@/public/images/travel/arch-vip-arrival.jpg";
import heroPanoramicHejaz from "@/public/images/travel/hero-panoramic-hejaz.jpg";
import ziyaratMadinahQuba from "@/public/images/travel/ziyarat-madinah-quba.jpg";

export const metadata: Metadata = buildPageMetadata({
  title: "All Saudi Transfer Routes — Paradise Promises Travels & Tours",
  description:
    "Browse private airport, inter-city, Haramain Rail station, and Ziyarat routes across Jeddah, Makkah, Madinah, Taif, and Badr.",
  canonicalPath: "/travel/routes",
});

const CORRIDOR_HIGHLIGHTS = [
  {
    title: "Airport Meet & Greet (JED & MED)",
    image: archVipArrival,
    alt: "Private chauffeur welcoming arriving guests outside a sunlit Saudi airport terminal",
  },
  {
    title: "Makkah ↔ Madinah Express Corridor",
    image: heroPanoramicHejaz,
    alt: "Scenic Saudi highway winding through sunlit Hejaz mountains",
  },
  {
    title: "Ziyarat & Sacred Landmarks",
    image: ziyaratMadinahQuba,
    alt: "Sunlit Masjid Quba courtyard in Madinah framed by palms and limestone arches",
  },
] as const;

export default function TravelRoutesPage() {
  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.groupName, path: "/" },
      { name: "Travels & Tours", path: "/travel" },
      { name: "All Routes", path: "/travel/routes" },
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
          { label: "All Routes" },
        ]}
        eyebrow="Complete Route Directory"
        title="Private Transfer Routes Across Saudi Arabia"
        summary="Every corridor is private, door-to-door, and scheduled around your flight arrival, Haramain train, or hotel check-out."
        whatsappPrefill="Assalam-o-Alaikum Paradise Promises Travels & Tours, please share a quote for my Saudi transfer route."
        backgroundImage={travelCategoryHeroes.routes}
      />

      <section className="border-b border-border-gold-soft bg-card py-12">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-5 sm:px-8 md:grid-cols-3 lg:px-12">
          {CORRIDOR_HIGHLIGHTS.map((item) => (
            <figure
              key={item.title}
              className="group relative aspect-[16/10] overflow-hidden rounded-[var(--radius-md)] border border-border-gold-soft shadow-[var(--shadow-card)]"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 767px) 100vw, 33vw"
                placeholder="blur"
                className="object-cover transition-transform duration-[var(--duration-slow)] group-hover:scale-105 motion-reduce:transition-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-primary-deep/85 via-transparent to-transparent"
              />
              <figcaption className="relative z-10 flex h-full items-end p-5 font-serif text-lg font-semibold text-on-primary">
                {item.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-page py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <TravelRoutesDirectory groups={travelRouteGroups} />
        </div>
      </section>

      <TravelFinalCtaSection data={travelHomeSections.finalCta} />
    </PageTransition>
  );
}
