import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { FormationPackageComparisonSection } from "@/components/sections/formation/formation-package-comparison-section";
import { FormationSectionHeader } from "@/components/sections/formation/formation-section-header";
import type { PackagesPageData } from "@/content/formation/pricing-packages-content";

interface FormationPackagesSectionsProps {
  data: PackagesPageData;
}

/** Package tier cards and delegated comparison/add-ons sections. */
export function FormationPackagesSections({ data }: FormationPackagesSectionsProps) {
  return (
    <>
      <section aria-labelledby="package-tiers-heading" className="bg-card py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <FormationSectionHeader
            id="package-tiers-heading"
            eyebrow="Package Structure"
            heading="Select the launch scope that matches your entry plan"
          />

          <div className="mt-12 grid auto-rows-fr grid-cols-1 gap-7 lg:grid-cols-3">
            {data.tiers.map((tier, index) => {
              const isFeatured = Boolean(tier.featured);
              return (
                <article
                  key={tier.id}
                  data-reveal="up"
                  data-reveal-delay={String(index)}
                  className={`group flex h-full flex-col justify-between rounded-[var(--radius-sm)] border p-8 text-start shadow-[var(--shadow-card)] transition-colors duration-[var(--duration-base)] motion-reduce:transition-none lg:p-9 ${
                    isFeatured
                      ? "border-primary bg-primary text-on-primary hover:border-border-strong/60 hover:bg-card hover:text-ink"
                      : "border-border-strong/60 bg-card text-ink hover:border-primary hover:bg-primary hover:text-on-primary"
                  }`}
                >
                  <div>
                    {tier.eligibilityTag ? (
                      <p
                        className={`text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                          isFeatured
                            ? "text-gold-bright group-hover:text-gold-text"
                            : "text-gold-text group-hover:text-gold-bright"
                        }`}
                      >
                        {tier.eligibilityTag}
                      </p>
                    ) : null}
                    <h3
                      className={`mt-2.5 font-serif text-2xl font-semibold transition-colors ${
                        isFeatured
                          ? "text-on-primary group-hover:text-primary"
                          : "text-primary group-hover:text-on-primary"
                      }`}
                    >
                      {tier.name}
                    </h3>
                    <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1 border-b border-border-strong/40 pb-5">
                      <span
                        className={`font-serif text-3xl font-bold tracking-tight tabular-nums transition-colors sm:text-4xl ${
                          isFeatured
                            ? "text-gold-bright group-hover:text-primary"
                            : "text-primary group-hover:text-gold-bright"
                        }`}
                      >
                        {tier.priceDisplay}
                      </span>
                      {tier.priceNote ? (
                        <span
                          className={`text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors ${
                            isFeatured
                              ? "text-on-primary-secondary group-hover:text-ink-muted"
                              : "text-ink-muted group-hover:text-on-primary-secondary"
                          }`}
                        >
                          {tier.priceNote}
                        </span>
                      ) : null}
                    </div>
                    <p
                      className={`mt-4 text-sm leading-relaxed transition-colors ${
                        isFeatured
                          ? "text-on-primary-secondary group-hover:text-ink-secondary"
                          : "text-ink-secondary group-hover:text-on-primary-secondary"
                      }`}
                    >
                      {tier.summary}
                    </p>
                    <ul className="mt-6 space-y-3 border-t border-border-strong/40 pt-6">
                      {tier.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm leading-snug">
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 transition-colors ${
                              isFeatured
                                ? "text-gold-bright group-hover:text-gold-text"
                                : "text-gold-text group-hover:text-gold-bright"
                            }`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={tier.ctaHref}
                    className={`mt-8 inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-xs)] px-5 py-3 text-xs font-semibold tracking-[0.15em] uppercase transition-colors ${
                      isFeatured
                        ? "bg-gold text-primary-deep group-hover:bg-primary group-hover:text-on-primary"
                        : "bg-primary text-on-primary group-hover:bg-gold group-hover:text-primary-deep"
                    }`}
                  >
                    <span>{tier.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <FormationPackageComparisonSection data={data} />
    </>
  );
}
