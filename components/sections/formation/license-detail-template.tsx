import { CheckCircle2, Landmark, Users } from "lucide-react";
import { FormationFaqBand } from "@/components/sections/formation/formation-faq-band";
import { FormationFinalCtaSection } from "@/components/sections/formation/formation-final-cta-section";
import { FormationPageHero } from "@/components/sections/formation/formation-page-hero";
import { FormationRelatedCardsSection } from "@/components/sections/formation/formation-related-cards-section";
import { LicenseDetailRequirementsSection } from "@/components/sections/formation/license-detail-requirements-section";
import { CornerDotWave } from "@/components/ui/corner-dot-wave";
import { getFormationInnerFinalCta } from "@/content/formation/formation-shared-cta";
import type { FormationLicenseDetail } from "@/types/formation-pages";

interface LicenseDetailTemplateProps {
  license: FormationLicenseDetail;
  relatedLicenses: readonly FormationLicenseDetail[];
}

/** Shared 12-section page template driven by all 10 Saudi license routes. */
export function LicenseDetailTemplate({
  license,
  relatedLicenses,
}: LicenseDetailTemplateProps) {
  const finalCta = getFormationInnerFinalCta();

  return (
    <>
      <FormationPageHero
        breadcrumbs={[
          { label: "Home", href: "/formation" },
          { label: "Licenses", href: "/formation/licenses" },
          { label: license.title },
        ]}
        hero={{
          eyebrow: "Saudi Business Licensing",
          title: license.title,
          summary: license.shortSummary,
          ctaLabel: "Check license eligibility",
          ctaHref: "/formation/contact",
          whatsappPrefill: `Hello Paradise Promises, I would like guidance on the ${license.title}.`,
          metaPills: [
            { label: "Issuing Authority", value: license.issuingAuthority },
            { label: "Suited For", value: license.whoItSuitsShort },
            { label: "Timeline", value: license.typicalTimelineNote },
          ],
        }}
      />

      <section aria-labelledby="license-about-heading" className="bg-card py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <div data-reveal="up" className="text-start lg:col-span-7">
            <div className="inline-flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold-text" />
              <p className="text-[11px] font-semibold tracking-[0.24em] text-gold-text uppercase">What This License Is</p>
            </div>
            <h2 id="license-about-heading" className="mt-5 font-serif text-3xl font-semibold tracking-[-0.02em] text-primary sm:text-4xl">
              Regulatory purpose and investment scope
            </h2>
            <p className="mt-5 text-base leading-[1.75] text-ink-secondary sm:text-lg">{license.whatItIs}</p>
          </div>

          <aside
            data-reveal="up"
            data-reveal-delay="1"
            className="rounded-[var(--radius-sm)] border border-border-strong/60 border-t-[3px] border-t-gold bg-page p-8 text-start shadow-[var(--shadow-card)] lg:col-span-5"
          >
            <Landmark className="h-7 w-7 text-gold-text" strokeWidth={1.65} aria-hidden="true" />
            <p className="mt-4 text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">Issuing Authority</p>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-primary">{license.issuingAuthority}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">{license.authoritySummary}</p>
          </aside>
        </div>
      </section>

      <section
        aria-labelledby="license-scope-heading"
        className="relative overflow-clip border-y border-border-strong/50 bg-subtle py-20 lg:py-28"
      >
        <CornerDotWave position="top-start" />
        <CornerDotWave position="bottom-end" />

        <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14">
          <div data-reveal="up" className="rounded-[var(--radius-sm)] border border-border-strong/60 bg-card p-8 text-start shadow-[var(--shadow-card)]">
            <Users className="h-7 w-7 text-gold-text" strokeWidth={1.65} aria-hidden="true" />
            <p className="mt-4 text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">Eligible Applicants</p>
            <h2 id="license-scope-heading" className="mt-2 font-serif text-2xl font-semibold text-primary">Who can apply</h2>
            <ul className="mt-6 flex flex-col gap-3.5">
              {license.whoCanApply.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-text" strokeWidth={1.65} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal="up" data-reveal-delay="1" className="rounded-[var(--radius-sm)] border border-border-strong/60 bg-card p-8 text-start shadow-[var(--shadow-card)]">
            <CheckCircle2 className="h-7 w-7 text-gold-text" strokeWidth={1.65} aria-hidden="true" />
            <p className="mt-4 text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">ISIC Scope</p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-primary">Allowed activities</h2>
            <ul className="mt-6 flex flex-col gap-3.5">
              {license.allowedActivities.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.65} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <LicenseDetailRequirementsSection
        requirements={license.requirements}
        documentsNeeded={license.documentsNeeded}
        steps={license.steps}
        timeAndCost={license.timeAndCost}
      />

      <FormationFaqBand
        headingId="license-faq-heading"
        heading={`Common questions on ${license.title}`}
        items={license.faqs}
        surface="subtle"
      />

      <FormationRelatedCardsSection
        id="related-licenses-heading"
        eyebrow="Related Licenses"
        heading="Compare other Saudi licensing tracks"
        ctaLabel="View all licenses"
        ctaHref="/formation/licenses"
        items={relatedLicenses.map((rel) => ({
          slug: rel.slug,
          href: `/formation/licenses/${rel.slug}`,
          title: rel.title,
          description: rel.shortSummary,
          icon: rel.icon,
        }))}
      />

      <FormationFinalCtaSection data={finalCta} />
    </>
  );
}
