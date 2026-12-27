import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { TravelAboutCredentialsSection } from "@/components/sections/travel/travel-about-credentials-section";
import { TravelFinalCtaSection } from "@/components/sections/travel/travel-final-cta-section";
import { TravelPageHero } from "@/components/sections/travel/travel-page-hero";
import { TravelTeamGrid } from "@/components/sections/travel/travel-team-grid";
import { EditorialMediaFrame } from "@/components/ui/editorial-media-frame";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import { groupOfficeMedia } from "@/content/shared/group-team-data";
import { getAllTravelAboutSubpages } from "@/content/travel/about-data";
import { travelCategoryHeroes } from "@/content/travel/category-heroes";
import { travelHomeSections } from "@/content/travel/travel-home-sections";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us — Paradise Promises Travels & Tours",
  description:
    "Learn about Paradise Promises Travels & Tours: 11+ years of experience, 50,000+ clients served, 14 private vehicles, our Madinah office, and our leadership team.",
  canonicalPath: "/travel/about",
});

export default function TravelAboutIndexPage() {
  const subpages = getAllTravelAboutSubpages();
  const office = siteConfig.offices[0];
  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.groupName, path: "/" },
      { name: "Travels & Tours", path: "/travel" },
      { name: "About Us", path: "/travel/about" },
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
          { label: "About Us" },
        ]}
        eyebrow="Paradise Promises Travels & Tours"
        title="Dedicated Ground Hospitality Across Saudi Arabia"
        summary="Serving Pakistani and international pilgrims, families, and travel agencies from Madinah across Makkah, Jeddah, Taif, and Badr."
        whatsappPrefill="Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like to learn more about your company and services."
        backgroundImage={travelCategoryHeroes.about}
      />

      <section className="bg-card py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-12 px-5 text-start sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:sticky lg:top-28 lg:col-span-6 lg:self-start">
            <EditorialMediaFrame
              image={groupOfficeMedia.madinahReception.image}
              alt={groupOfficeMedia.madinahReception.alt}
              placeholderLabel="Madinah Office Reception"
              aspect="4/3"
              sizes="(max-width: 1023px) 100vw, 50vw"
              priority
            />
          </div>

          <div className="space-y-4 lg:sticky lg:top-28 lg:col-span-6 lg:self-start">
            <span className="font-mono text-xs tracking-[0.18em] text-gold-text uppercase">
              Madinah Headquarters
            </span>
            <h2 className="font-serif text-3xl font-semibold text-primary">
              Rooted in Madinah · Serving All of Saudi Arabia
            </h2>
            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
              With 11+ years of experience and 50,000+ clients served across Paradise Promises Group, our travel division coordinates private airport pickups, inter-city rides, and Ziyarat tours directly from our Madinah office.
            </p>
            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
              Every family transfer, Haramain rail connection, and partner travel agency manifest is managed directly by our on-ground Saudi operations desk with clear WhatsApp confirmation prior to arrival.
            </p>
            {office ? (
              <div className="space-y-2.5 rounded-[var(--radius-md)] border border-border-gold-soft border-t-2 border-t-gold bg-page p-5 text-sm text-ink">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-text" aria-hidden="true" />
                  <span>{office.address}</span>
                </p>
                <p className="flex items-start gap-2.5 text-ink-secondary">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-text" aria-hidden="true" />
                  <span>Office Hours: {siteConfig.officeHours}</span>
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="border-t border-border-gold-soft bg-page py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 text-start sm:px-8 lg:px-12">
          <div className="mb-10 max-w-2xl">
            <span className="font-mono text-xs tracking-[0.18em] text-gold-text uppercase">Leadership &amp; Advisory Desk</span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-primary">Meet Our Leadership Team</h2>
          </div>
          <TravelTeamGrid />
        </div>
      </section>

      <TravelAboutCredentialsSection
        stats={travelHomeSections.processChapter.stats}
        registrationsLabel={travelHomeSections.processChapter.registrationsLabel}
        registrations={travelHomeSections.processChapter.registrations}
      />

      <section className="bg-subtle py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 text-start sm:px-8 lg:px-12">
          <h2 className="mb-8 font-serif text-2xl font-semibold text-primary sm:text-3xl">Explore More About Us</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {subpages.map((item) => (
              <Link
                key={item.slug}
                href={`/travel/about/${item.slug}`}
                prefetch={false}
                className="group flex flex-col justify-between rounded-[var(--radius-md)] border border-border-gold-soft border-t-[3px] border-t-gold bg-card p-6 shadow-[var(--shadow-card)] transition-colors hover:bg-primary hover:text-on-primary"
              >
                <div>
                  <span className="font-mono text-[11px] tracking-[0.14em] text-gold-text uppercase transition-colors group-hover:text-gold-bright">{item.eyebrow}</span>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-primary transition-colors group-hover:text-on-primary">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary transition-colors group-hover:text-on-primary-secondary">{item.shortSummary}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold tracking-[0.1em] text-primary uppercase transition-colors group-hover:text-gold-bright">
                  <span>Read more</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <TravelFinalCtaSection data={travelHomeSections.finalCta} />
    </PageTransition>
  );
}
