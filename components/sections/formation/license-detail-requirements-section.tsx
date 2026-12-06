import { CheckCircle2, Clock, FileText, Info, ShieldCheck, Wallet } from "lucide-react";
import { FormationSectionHeader } from "@/components/sections/formation/formation-section-header";
import type { FormationLicenseDetail } from "@/types/formation-pages";

interface LicenseDetailRequirementsSectionProps {
  requirements: FormationLicenseDetail["requirements"];
  documentsNeeded: FormationLicenseDetail["documentsNeeded"];
  steps: FormationLicenseDetail["steps"];
  timeAndCost: FormationLicenseDetail["timeAndCost"];
}

/** Requirements, documents checklist, ordered application steps, and Time & Cost band for License pages. */
export function LicenseDetailRequirementsSection({
  requirements,
  documentsNeeded,
  steps,
  timeAndCost,
}: LicenseDetailRequirementsSectionProps) {
  return (
    <>
      <section aria-labelledby="license-req-heading" className="bg-card py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14">
          <div
            data-reveal="up"
            className="rounded-[var(--radius-sm)] border border-border-strong/60 border-t-[3px] border-t-gold bg-page p-8 text-start shadow-[var(--shadow-card)]"
          >
            <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">
              Eligibility & Conditions
            </p>
            <h2 id="license-req-heading" className="mt-3 font-serif text-2xl font-semibold text-primary sm:text-3xl">
              Requirements
            </h2>
            <ul className="mt-6 flex flex-col gap-4">
              {requirements.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-text" strokeWidth={1.65} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            data-reveal="up"
            data-reveal-delay="1"
            className="rounded-[var(--radius-sm)] border border-border-strong/60 border-t-[3px] border-t-primary bg-page p-8 text-start shadow-[var(--shadow-card)]"
          >
            <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">
              Filing File
            </p>
            <h2 className="mt-3 font-serif text-2xl font-semibold text-primary sm:text-3xl">
              Documents needed
            </h2>
            <ul className="mt-6 flex flex-col gap-4">
              {documentsNeeded.map((doc) => (
                <li key={doc} className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  <FileText className="mt-0.5 h-5 w-5 shrink-0 text-gold-text" strokeWidth={1.65} aria-hidden="true" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        data-surface="dark"
        aria-labelledby="license-steps-heading"
        className="border-y border-border-gold-soft bg-primary py-20 text-on-primary lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <FormationSectionHeader
            id="license-steps-heading"
            eyebrow="Application Sequence"
            heading="Steps to get this license"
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
                <h3 className="mt-4 font-serif text-xl font-semibold text-on-primary">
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

      <section aria-labelledby="license-time-cost-heading" className="bg-primary-tint py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <FormationSectionHeader
            id="license-time-cost-heading"
            eyebrow="Planning & Budgeting"
            heading="Time and cost considerations"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <article data-reveal="up" className="border-t-[3px] border-t-gold bg-card p-7 text-start shadow-[var(--shadow-card)]">
              <Clock className="h-6 w-6 text-gold-text" strokeWidth={1.65} aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl font-semibold text-primary">{timeAndCost.timelineLabel}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{timeAndCost.timelineNote}</p>
            </article>
            <article data-reveal="up" data-reveal-delay="1" className="border-t-[3px] border-t-gold bg-card p-7 text-start shadow-[var(--shadow-card)]">
              <Wallet className="h-6 w-6 text-gold-text" strokeWidth={1.65} aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl font-semibold text-primary">{timeAndCost.pricingLabel}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{timeAndCost.pricingNote}</p>
            </article>
            <article data-reveal="up" data-reveal-delay="2" className="border-t-[3px] border-t-gold bg-card p-7 text-start shadow-[var(--shadow-card)]">
              <Info className="h-6 w-6 text-gold-text" strokeWidth={1.65} aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl font-semibold text-primary">Government fees</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{timeAndCost.governmentFeesNote}</p>
            </article>
          </div>
          <p className="mt-5 inline-flex items-center gap-2 text-xs text-ink-secondary">
            <CheckCircle2 className="h-4 w-4 text-gold-text" aria-hidden="true" />
            <span>Exact fee and timing schedules are issued in writing after confirming shareholder structure.</span>
          </p>
        </div>
      </section>
    </>
  );
}
