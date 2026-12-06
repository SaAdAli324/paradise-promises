import { Clock, FileText, Info, Wallet } from "lucide-react";
import { FormationSectionHeader } from "@/components/sections/formation/formation-section-header";
import type { FormationServiceDetail } from "@/types/formation-pages";

interface ServiceDetailProcessSectionProps {
  steps: FormationServiceDetail["steps"];
  documentsRequired: FormationServiceDetail["documentsRequired"];
  timeAndCost: FormationServiceDetail["timeAndCost"];
}

/** Ordered steps band plus Documents Required and Time & Cost breakdown for Service pages. */
export function ServiceDetailProcessSection({
  steps,
  documentsRequired,
  timeAndCost,
}: ServiceDetailProcessSectionProps) {
  return (
    <>
      <section
        data-surface="dark"
        aria-labelledby="service-steps-heading"
        className="border-y border-border-gold-soft bg-primary py-20 text-on-primary lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <FormationSectionHeader
            id="service-steps-heading"
            eyebrow="How It Works"
            heading="Structured stages from intake to completion"
            surface="dark"
          />

          <ol className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li
                key={step.number ?? step.title}
                data-reveal="up"
                data-reveal-delay={String(Math.min(index, 4))}
                className="border-t-2 border-gold/80 pt-6 text-start"
              >
                <span className="font-serif text-4xl font-semibold text-gold-bright">
                  {step.number}
                </span>
                <h3 className="mt-4 font-serif text-xl leading-snug font-semibold text-on-primary">
                  {step.title}
                </h3>
                {step.description ? (
                  <p className="mt-2.5 text-sm leading-relaxed text-on-primary-secondary">
                    {step.description}
                  </p>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="service-docs-heading" className="bg-card py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
          <div data-reveal="up" className="text-start lg:col-span-7">
            <div className="inline-flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold-text" />
              <p className="text-[11px] font-semibold tracking-[0.24em] text-gold-text uppercase">
                Preparation Checklist
              </p>
            </div>
            <h2
              id="service-docs-heading"
              className="mt-5 font-serif text-3xl font-semibold tracking-[-0.02em] text-primary sm:text-4xl"
            >
              Documents typically required
            </h2>
            <ul className="mt-8 divide-y divide-border-subtle border-y border-border-subtle">
              {documentsRequired.map((doc) => (
                <li key={doc} className="flex items-start gap-3.5 py-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  <FileText className="mt-1 h-5 w-5 shrink-0 text-gold-text" strokeWidth={1.65} aria-hidden="true" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            data-reveal="up"
            data-reveal-delay="1"
            className="rounded-[var(--radius-sm)] border border-border-strong/70 border-t-[3px] border-t-gold bg-subtle p-8 text-start shadow-[var(--shadow-card)] lg:col-span-5"
          >
            <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">
              Time & Cost
            </p>
            <div className="mt-6 space-y-6">
              <div className="flex items-start gap-3.5">
                <Clock className="mt-1 h-6 w-6 shrink-0 text-gold-text" strokeWidth={1.65} aria-hidden="true" />
                <div>
                  <h3 className="font-serif text-xl font-semibold text-primary">
                    {timeAndCost.timelineLabel}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {timeAndCost.timelineNote}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5 border-t border-border-strong/55 pt-6">
                <Wallet className="mt-1 h-6 w-6 shrink-0 text-gold-text" strokeWidth={1.65} aria-hidden="true" />
                <div>
                  <h3 className="font-serif text-xl font-semibold text-primary">
                    {timeAndCost.pricingLabel}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {timeAndCost.pricingNote}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5 border-t border-border-strong/55 pt-6">
                <Info className="mt-1 h-6 w-6 shrink-0 text-gold-text" strokeWidth={1.65} aria-hidden="true" />
                <p className="text-xs leading-relaxed text-ink-secondary">
                  {timeAndCost.governmentFeesNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
