import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { BrandIcon } from "@/components/ui/brand-icon";
import { PageTransition } from "@/components/ui/page-transition";
import { buildWhatsAppHref } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Booking Inquiry Received — Paradise Promises Travels & Tours",
  description:
    "Thank you for contacting Paradise Promises Travels & Tours. Our coordinators will reply with your transport quote.",
  canonicalPath: "/travel/thank-you",
});

export default function TravelThankYouPage() {
  const whatsappHref = buildWhatsAppHref(
    "Assalam-o-Alaikum Paradise Promises Travels & Tours, I just submitted a booking inquiry on your website.",
    "travel"
  );

  return (
    <PageTransition>
      <section className="bg-page py-24 lg:py-32">
        <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
          <CheckCircle2 className="mx-auto h-12 w-12 text-primary" aria-hidden="true" />
          <h1 className="mt-5 font-serif text-3xl font-semibold text-primary sm:text-4xl">
            Inquiry Received
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-secondary">
            Thank you for reaching out to Paradise Promises Travels &amp; Tours. Our Saudi travel coordinators will review your itinerary and respond with a written quote shortly.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {whatsappHref.startsWith("https://") ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-pill)] bg-primary px-6 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-hover"
              >
                <BrandIcon name="whatsapp" className="h-4 w-4 text-gold-bright" />
                <span>Chat on WhatsApp</span>
              </a>
            ) : null}

            <Link
              href="/travel"
              className="inline-flex min-h-11 items-center rounded-[var(--radius-pill)] border border-primary px-6 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary-tint"
            >
              Back to Travels Home
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
