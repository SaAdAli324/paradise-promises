import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Info } from "lucide-react";
import { CornerDotWave } from "@/components/ui/corner-dot-wave";
import { FormationSectionHeader } from "@/components/sections/formation/formation-section-header";
import type { PricingPageData } from "@/content/formation/pricing-packages-content";

interface FormationPricingSectionsProps {
  data: PricingPageData;
}

/** Pricing page sections: How We Price, Service Summary Grid, Included vs Extra, and Government Fees. */
export function FormationPricingSections({ data }: FormationPricingSectionsProps) {
  return (
    <>
      <section aria-labelledby="how-we-price-heading" className="bg-card py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <FormationSectionHeader
            id="how-we-price-heading"
            eyebrow={data.howWePrice.eyebrow}
            heading={data.howWePrice.heading}
          />
          <div data-reveal="up" className="mt-6 max-w-3xl space-y-4 text-start text-base leading-relaxed text-ink-secondary">
            {data.howWePrice.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="mt-12 grid auto-rows-fr grid-cols-1 gap-6 md:grid-cols-3">
            {data.howWePrice.principles.map((item, index) => (
              <article
                key={item.title}
                data-reveal="up"
                data-reveal-delay={String(index)}
                className="flex h-full flex-col justify-between rounded-[var(--radius-sm)] border border-border-strong/60 border-t-[3px] border-t-gold bg-page p-7 text-start shadow-[var(--shadow-card)]"
              >
                <div>
                  <h3 className="font-serif text-xl font-semibold text-primary">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="price-summary-heading"
        className="relative overflow-clip border-y border-border-strong/50 bg-subtle py-20 lg:py-28"
      >
        <CornerDotWave position="top-start" />
        <CornerDotWave position="bottom-end" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8">
          <FormationSectionHeader
            id="price-summary-heading"
            eyebrow={data.priceSummaryHeading.eyebrow}
            heading={data.priceSummaryHeading.heading}
            intro={data.priceSummaryHeading.intro}
          />

          <div data-reveal="up" className="mt-12 divide-y divide-border-strong/60 rounded-[var(--radius-sm)] border border-border-strong/60 bg-card shadow-[var(--shadow-card)]">
            {data.priceSummaryHeading.rows.map((row) => (
              <div key={row.slug} className="grid grid-cols-1 items-center gap-4 px-6 py-5 text-start md:grid-cols-12">
                <div className="md:col-span-5">
                  <Link
                    href={`/formation/services/${row.slug}`}
                    prefetch={false}
                    className="group inline-flex items-center gap-2 font-serif text-lg font-semibold text-primary hover:text-gold-text"
                  >
                    <span>{row.serviceTitle}</span>
                    <ArrowUpRight className="h-4 w-4 text-ink-muted group-hover:text-gold-text" aria-hidden="true" />
                  </Link>
                  <p className="mt-1 text-xs leading-relaxed text-ink-secondary">{row.summary}</p>
                </div>
                <div className="md:col-span-3">
                  <span className="text-sm font-semibold text-primary">{row.feeDisplay}</span>
                </div>
                <div className="text-xs text-ink-muted md:col-span-4 md:text-end">
                  {row.scopeNote}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="included-extra-heading" className="bg-card py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <FormationSectionHeader
            id="included-extra-heading"
            eyebrow={data.includedVsExtra.eyebrow}
            heading={data.includedVsExtra.heading}
          />
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div data-reveal="up" className="rounded-[var(--radius-sm)] border border-border-strong/60 border-t-[3px] border-t-primary bg-page p-8 text-start">
              <h3 className="font-serif text-2xl font-semibold text-primary">{data.includedVsExtra.includedTitle}</h3>
              <ul className="mt-5 space-y-3.5">
                {data.includedVsExtra.includedItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal="up" data-reveal-delay="1" className="rounded-[var(--radius-sm)] border border-border-strong/60 border-t-[3px] border-t-gold bg-page p-8 text-start">
              <h3 className="font-serif text-2xl font-semibold text-primary">{data.includedVsExtra.extraTitle}</h3>
              <ul className="mt-5 space-y-3.5">
                {data.includedVsExtra.extraItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-text" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside
            data-reveal="up"
            className="mt-12 rounded-[var(--radius-sm)] border border-border-primary-subtle border-s-4 border-s-gold bg-primary-tint p-8 text-start"
          >
            <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">
              {data.governmentFees.eyebrow}
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-primary">{data.governmentFees.heading}</h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-secondary">
              {data.governmentFees.description}
            </p>
            <ul className="mt-4 space-y-2 text-xs text-ink-secondary">
              {data.governmentFees.points.map((pt) => (
                <li key={pt}>• {pt}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
