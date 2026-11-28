import { ActionLink } from "@/components/ui/action-link";
import type { FormationHomeData } from "@/types/formation";

interface FormationFinalCtaSectionProps {
  data: FormationHomeData["finalCta"];
}

export function FormationFinalCtaSection({
  data,
}: FormationFinalCtaSectionProps) {
  return (
    <section
      id="consultation"
      aria-labelledby="final-cta-heading"
      className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:py-24"
    >
      <div
        data-surface="dark"
        className="relative overflow-hidden rounded-[var(--radius-lg)] border border-border-gold-ring bg-primary p-8 text-start text-on-primary shadow-[var(--shadow-panel)] sm:p-14"
      >
        <div
          aria-hidden="true"
          className="pp-arch-grid pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[var(--radius-md)] border border-border-gold-soft"
        />

        <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span
              aria-hidden="true"
              className="mb-4 block h-2.5 w-2.5 rotate-45 bg-gold-bright"
            />
            <h2
              id="final-cta-heading"
              className="font-serif text-3xl leading-[1.12] font-semibold tracking-tight text-on-primary sm:text-4xl lg:text-[2.6rem]"
            >
              {data.heading}
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-on-primary-secondary sm:text-lg">
              {data.summaryLine}
            </p>
          </div>

          <div className="shrink-0">
            <ActionLink
              href={data.ctaHref}
              variant="gold"
              className="min-h-12 px-7 py-3"
            >
              {data.ctaLabel}
            </ActionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
