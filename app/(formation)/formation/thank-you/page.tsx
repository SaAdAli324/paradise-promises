import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, MessageCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { PageTransition } from "@/components/ui/page-transition";
import { buildWhatsAppHref } from "@/config/site";
import { thankYouPageData } from "@/content/formation/contact-legal-content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Thank You — Paradise Formations",
    description:
      "Your inquiry has been submitted to Paradise Formations. Here is what happens next.",
    canonicalPath: "/formation/thank-you",
  }),
  robots: { index: false, follow: false },
};

export default function FormationThankYouPage() {
  const whatsappHref = buildWhatsAppHref(
    thankYouPageData.whatsappPrefill,
    "formation"
  );

  return (
    <PageTransition>
      <section className="flex flex-1 flex-col justify-center bg-subtle px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto w-full max-w-3xl rounded-[var(--radius-sm)] border border-border-strong/60 border-t-[3px] border-t-gold bg-card p-8 text-start shadow-[var(--shadow-panel)] sm:p-12">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/formation" },
              { label: "Contact", href: "/formation/contact" },
              { label: "Thank You" },
            ]}
          />

          <div className="mt-7 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-gold-text uppercase">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>{thankYouPageData.eyebrow}</span>
          </div>

          <h1 className="mt-4 font-serif text-3xl font-semibold tracking-[-0.02em] text-primary sm:text-4xl">
            {thankYouPageData.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-ink-secondary">
            {thankYouPageData.message}
          </p>

          <div className="mt-8 border-y border-border-subtle py-6">
            <h2 className="text-xs font-semibold tracking-[0.18em] text-gold-text uppercase">
              What happens next
            </h2>
            <ol className="mt-4 space-y-3 text-sm leading-relaxed text-ink-secondary">
              {thankYouPageData.nextSteps.map((step, index) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="font-serif text-base font-semibold text-primary">
                    0{index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            {whatsappHref.startsWith("https://") ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2.5 rounded-[var(--radius-xs)] bg-primary px-6 py-3 text-xs font-semibold tracking-[0.15em] text-on-primary uppercase hover:bg-primary-hover"
              >
                <MessageCircle className="h-4 w-4 text-gold-bright" aria-hidden="true" />
                <span>{thankYouPageData.whatsappLabel}</span>
              </a>
            ) : null}

            <Link
              href="/formation"
              className="inline-flex min-h-12 items-center gap-1.5 border-b-2 border-primary pb-1 text-xs font-semibold tracking-[0.15em] text-primary uppercase hover:border-gold-text hover:text-gold-text"
            >
              <span>Return to Paradise Formations Home</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
