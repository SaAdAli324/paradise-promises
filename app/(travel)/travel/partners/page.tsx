import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TravelFinalCtaSection } from "@/components/sections/travel/travel-final-cta-section";
import { TravelPageHero } from "@/components/sections/travel/travel-page-hero";
import { TravelPartnerLogosSection } from "@/components/sections/travel/travel-partner-logos-section";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import { travelCategoryHeroes } from "@/content/travel/category-heroes";
import { travelPartnersData } from "@/content/travel/partners-and-legal-data";
import { travelHomeSections } from "@/content/travel/travel-home-sections";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import gmcYukonXlImg from "@/public/images/travel/fleet/gmc-yukon-xl.jpg";
import hyundaiStariaImg from "@/public/images/travel/fleet/hyundai-staria.jpg";
import luxuryBusImg from "@/public/images/travel/fleet/luxury-bus.jpg";
import toyotaCoasterImg from "@/public/images/travel/fleet/toyota-coaster.jpg";
import toyotaHiaceImg from "@/public/images/travel/fleet/toyota-hiace.jpg";

export const metadata: Metadata = buildPageMetadata({
  title: "For Travel Agents (B2B) — Paradise Promises Travels & Tours",
  description:
    "B2B Saudi ground transport partnerships for travel agencies and Umrah tour operators across sedans, Staria vans, GMC SUVs, Hiace, Coasters, and coaches.",
  canonicalPath: "/travel/partners",
});

const B2B_FLEET_SHOWCASE = [
  { name: "GMC Yukon XL", href: "/travel/fleet/gmc-yukon-xl", image: gmcYukonXlImg },
  { name: "Hyundai Staria", href: "/travel/fleet/hyundai-staria", image: hyundaiStariaImg },
  { name: "Toyota Hiace", href: "/travel/fleet/toyota-hiace", image: toyotaHiaceImg },
  { name: "Toyota Coaster", href: "/travel/fleet/toyota-coaster", image: toyotaCoasterImg },
  { name: "Luxury Group Bus", href: "/travel/fleet/luxury-bus", image: luxuryBusImg },
] as const;

export default function TravelPartnersPage() {
  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.groupName, path: "/" },
      { name: "Travels & Tours", path: "/travel" },
      { name: "For Travel Agents (B2B)", path: "/travel/partners" },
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
          { label: "For Travel Agents (B2B)" },
        ]}
        eyebrow={travelPartnersData.eyebrow}
        title={travelPartnersData.title}
        summary={travelPartnersData.summary}
        whatsappPrefill={travelPartnersData.whatsappPrefill}
        ctaLabel="Contact B2B Desk on WhatsApp"
        secondaryHref="/travel/partners/terms"
        secondaryLabel="Read Partner Terms"
        backgroundImage={travelCategoryHeroes.partnersInfo}
      />

      <section className="border-b border-border-gold-soft bg-card py-14">
        <div className="mx-auto max-w-[1440px] px-5 text-start sm:px-8 lg:px-12">
          <h2 className="mb-6 font-serif text-2xl font-semibold text-primary">
            B2B Group &amp; VIP Fleet Lineup
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {B2B_FLEET_SHOWCASE.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                className="group overflow-hidden rounded-[var(--radius-md)] border border-border-gold-soft bg-page shadow-[var(--shadow-card)] transition-colors hover:border-primary"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 639px) 50vw, 20vw"
                    placeholder="blur"
                    className="object-cover transition-transform duration-[var(--duration-slow)] group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
                <p className="p-3 font-serif text-sm font-semibold text-primary">
                  {item.name}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-page py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 text-start sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {travelPartnersData.benefits.map((item) => (
              <article
                key={item.title}
                className="rounded-[var(--radius-md)] border border-border-gold-soft border-t-[3px] border-t-gold bg-card p-7 shadow-[var(--shadow-card)]"
              >
                <h2 className="font-serif text-xl font-semibold text-primary">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10">
            <Link
              href="/travel/partners/terms"
              prefetch={false}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-gold-text"
            >
              <span>View Partner Terms &amp; Conditions</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <TravelPartnerLogosSection surface="subtle" />

      <TravelFinalCtaSection data={travelHomeSections.finalCta} />
    </PageTransition>
  );
}
