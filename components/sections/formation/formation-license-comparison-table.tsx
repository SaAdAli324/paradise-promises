import Link from "next/link";
import { FormationSectionHeader } from "@/components/sections/formation/formation-section-header";
import type { FormationLicenseDetail } from "@/types/formation-pages";

interface FormationLicenseComparisonTableProps {
  licenses: readonly FormationLicenseDetail[];
}

/** Accessible comparison table across all 10 Saudi licensing pathways. */
export function FormationLicenseComparisonTable({
  licenses,
}: FormationLicenseComparisonTableProps) {
  return (
    <section aria-labelledby="license-comparison-heading" className="border-t border-border-primary-subtle bg-primary-tint py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <FormationSectionHeader
          id="license-comparison-heading"
          eyebrow="Quick Comparison"
          heading="Compare issuing authority, suitability, and milestone timing"
        />

        <div
          data-reveal="up"
          className="mt-12 overflow-x-auto rounded-[var(--radius-sm)] border border-border-strong/60 bg-card shadow-[var(--shadow-card)]"
        >
          <table className="w-full border-collapse text-start text-sm">
            <thead>
              <tr className="border-b border-border-strong/70 bg-subtle text-[11px] font-semibold tracking-[0.16em] text-primary uppercase">
                <th scope="col" className="px-6 py-4 text-start">
                  License Category
                </th>
                <th scope="col" className="px-6 py-4 text-start">
                  Issuing Authority
                </th>
                <th scope="col" className="px-6 py-4 text-start">
                  Who It Suits
                </th>
                <th scope="col" className="px-6 py-4 text-start">
                  Typical Time Note
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {licenses.map((license) => (
                <tr key={license.slug} className="transition-colors hover:bg-page">
                  <td className="px-6 py-4 font-serif text-base font-semibold text-primary">
                    <Link
                      href={`/formation/licenses/${license.slug}`}
                      prefetch={false}
                      className="hover:text-gold-text hover:underline"
                    >
                      {license.title}
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-ink-secondary">
                    {license.issuingAuthority}
                  </td>
                  <td className="px-6 py-4 text-ink-secondary">
                    {license.whoItSuitsShort}
                  </td>
                  <td className="px-6 py-4 text-ink-muted">
                    {license.typicalTimelineNote}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
