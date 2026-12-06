import { AnimatedMetricValue } from "@/components/ui/animated-metric-value";
import { FormationSectionHeader } from "@/components/sections/formation/formation-section-header";
import { getFormationIcon } from "@/lib/formation-icons";
import type { FormationAboutData } from "@/types/formation-pages";

interface FormationAboutTrustSectionsProps {
  keyNumbers: FormationAboutData["keyNumbers"];
  approvals: FormationAboutData["approvals"];
}

/** About Us Sections 7–8: Verified key numbers and Saudi authorities/registrations. */
export function FormationAboutTrustSections({
  keyNumbers,
  approvals,
}: FormationAboutTrustSectionsProps) {
  return (
    <>
      <section aria-labelledby="about-numbers-heading" className="bg-card py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <FormationSectionHeader
            id="about-numbers-heading"
            eyebrow={keyNumbers.eyebrow}
            heading={keyNumbers.heading}
            intro={keyNumbers.note}
          />

          <dl className="mt-12 grid grid-cols-1 gap-8 border-y border-border-strong/60 py-10 sm:grid-cols-2 lg:grid-cols-4">
            {keyNumbers.items.map((item, index) => (
              <div
                key={item.label}
                data-reveal="up"
                data-reveal-delay={String(Math.min(index, 3))}
                className={
                  index > 0
                    ? "border-t border-border-subtle pt-6 sm:border-s sm:border-t-0 sm:ps-8 sm:pt-0"
                    : ""
                }
              >
                <dd className="font-serif text-4xl font-semibold tracking-tight text-primary">
                  <AnimatedMetricValue value={item.value} />
                </dd>
                <dt className="mt-3 text-sm leading-relaxed font-medium text-ink-secondary">
                  {item.label}
                </dt>
                {item.sourceNote ? (
                  <p className="mt-2 font-mono text-[11px] text-ink-muted">
                    {item.sourceNote}
                  </p>
                ) : null}
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section
        aria-labelledby="about-approvals-heading"
        className="border-t border-border-primary-subtle bg-primary-tint py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <FormationSectionHeader
            id="about-approvals-heading"
            eyebrow={approvals.eyebrow}
            heading={approvals.heading}
            intro={approvals.intro}
          />

          <div className="mt-12 grid auto-rows-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
            {approvals.items.map((item, index) => {
              const Icon = getFormationIcon(item.icon);
              return (
                <article
                  key={item.name}
                  data-reveal="up"
                  data-reveal-delay={String(Math.min(index, 4))}
                  className="flex h-full flex-col justify-between rounded-[var(--radius-sm)] border border-border-strong/60 border-t-[3px] border-t-gold bg-card p-6 text-start shadow-[var(--shadow-card)]"
                >
                  <div>
                    <Icon className="h-7 w-7 text-gold-text" strokeWidth={1.65} aria-hidden="true" />
                    <h3 className="mt-5 font-serif text-lg font-semibold text-primary">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                      {item.role}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
