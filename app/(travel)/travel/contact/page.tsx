import type { Metadata } from "next";
import { TravelContactDetails } from "@/components/sections/travel/travel-contact-details";
import { TravelContactForm } from "@/components/sections/travel/travel-contact-form";
import { TravelPageHero } from "@/components/sections/travel/travel-page-hero";
import { PageTransition } from "@/components/ui/page-transition";
import { siteConfig } from "@/config/site";
import { travelCategoryHeroes } from "@/content/travel/category-heroes";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Book Transfer & Contact Us — Paradise Promises Travels & Tours",
  description:
    "Request a private Umrah transport quote, airport pickup, or Ziyarat itinerary from our Saudi Arabia travel desk.",
  canonicalPath: "/travel/contact",
});

export default function TravelContactPage() {
  const structuredData = JSON.stringify([
    buildBreadcrumbJsonLd([
      { name: siteConfig.groupName, path: "/" },
      { name: "Travels & Tours", path: "/travel" },
      { name: "Book Transfer & Contact", path: "/travel/contact" },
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
          { label: "Contact & Booking" },
        ]}
        eyebrow="Booking & Quote Desk"
        title="Book Your Private Transfer"
        summary="Share your arrival airport, travel dates, passenger count, and luggage details to receive a clear written quote."
        whatsappPrefill="Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like to request a quote for private transport."
        secondaryHref="/travel/routes"
        secondaryLabel="Browse All Routes"
        backgroundImage={travelCategoryHeroes.contact}
      />

      <section className="bg-page py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:sticky lg:top-28 lg:col-span-7 lg:self-start">
            <TravelContactForm />
          </div>
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <TravelContactDetails />
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
