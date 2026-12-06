import { CornerDotWave } from "@/components/ui/corner-dot-wave";
import { FormationSectionHeader } from "@/components/sections/formation/formation-section-header";
import type { PackagesPageData } from "@/content/formation/pricing-packages-content";

interface FormationPackageComparisonSectionProps {
  data: PackagesPageData;
}

/** Package comparison matrix and optional modular add-ons section. */
export function FormationPackageComparisonSection({
  data,
}: FormationPackageComparisonSectionProps) {
  return (
    <section
      aria-labelledby="package-compare-heading"
      className="relative overflow-clip border-y border-border-strong/50 bg-subtle py-20 lg:py-28"
    >
      <CornerDotWave position="top-start" />
      <CornerDotWave position="bottom-end" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8">
        <FormationSectionHeader
          id="package-compare-heading"
          eyebrow="Detailed Comparison"
          heading="Compare package inclusions side by side"
        />
        <div
          data-reveal="up"
          className="mt-12 overflow-x-auto rounded-[var(--radius-sm)] border border-border-strong/60 bg-card shadow-[var(--shadow-card)]"
        >
          <table className="w-full border-collapse text-start text-sm">
            <thead>
              <tr className="border-b border-border-strong/70 bg-primary text-xs font-semibold tracking-[0.12em] text-on-primary uppercase">
                <th scope="col" className="px-6 py-4 text-start">
                  Deliverable
                </th>
                {data.tiers.map((tier) => (
                  <th key={tier.id} scope="col" className="px-6 py-4 text-start">
                    {tier.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {data.comparisonRows.map((row) => (
                <tr key={row.feature} className="hover:bg-page">
                  <td className="px-6 py-4 font-medium text-primary">
                    {row.feature}
                  </td>
                  {data.tiers.map((tier) => (
                    <td key={tier.id} className="px-6 py-4 text-ink-secondary">
                      {row.tiers[tier.id] ?? "—"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-20">
          <FormationSectionHeader
            id="package-addons-heading"
            eyebrow={data.addOnsHeading.eyebrow}
            heading={data.addOnsHeading.heading}
            intro={data.addOnsHeading.intro}
          />
          <div className="mt-10 grid auto-rows-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {data.addOnsHeading.items.map((addon, idx) => (
              <article
                key={addon.title}
                data-reveal="up"
                data-reveal-delay={String(idx)}
                className="flex h-full flex-col justify-between rounded-[var(--radius-sm)] border border-border-strong/60 border-t-[3px] border-t-gold bg-card p-6 text-start shadow-[var(--shadow-card)]"
              >
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-gold-text uppercase">
                    {addon.feeDisplay}
                  </p>
                  <h3 className="mt-3 font-serif text-lg font-semibold text-primary">
                    {addon.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                    {addon.scope}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
