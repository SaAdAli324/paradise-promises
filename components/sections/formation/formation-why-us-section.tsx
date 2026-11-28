import { ActionLink } from "@/components/ui/action-link";
import type { FormationHomeData } from "@/types/formation";

interface FormationWhyUsSectionProps {
  data: FormationHomeData["whyChooseUs"];
}

export function FormationWhyUsSection({ data }: FormationWhyUsSectionProps) {
  return (
    <section
      data-surface="dark"
      aria-labelledby="why-choose-us-heading"
      className="relative overflow-hidden border-y border-border-gold-soft bg-primary py-16 text-on-primary transition-colors duration-[var(--duration-base)] motion-reduce:transition-none lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pp-arch-grid pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="flex flex-col gap-6 text-start lg:sticky lg:top-28 lg:col-span-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-bright uppercase">
              {data.label}
            </p>
            <h2
              id="why-choose-us-heading"
              className="mt-3 font-serif text-3xl leading-[1.12] font-semibold tracking-tight text-on-primary sm:text-4xl"
            >
              {data.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-on-primary-secondary">
              {data.intro}
            </p>
          </div>

          <div className="pt-2">
            <ActionLink href={data.ctaHref} variant="gold">
              {data.ctaLabel}
            </ActionLink>
          </div>
        </div>

        <ol className="divide-y divide-border-gold-soft border-y border-border-gold-soft lg:col-span-8">
          {data.reasons.map((reason) => (
            <li
              key={reason.number}
              className="group grid grid-cols-1 gap-4 px-2 py-8 text-start transition-colors duration-[var(--duration-fast)] hover:bg-primary-deep/45 motion-reduce:transition-none sm:grid-cols-12 sm:items-baseline sm:px-5"
            >
              <span className="font-serif text-5xl leading-none font-semibold text-gold/80 transition-colors group-hover:text-gold-bright sm:col-span-3">
                {reason.number}
              </span>
              <div className="sm:col-span-9">
                <h3 className="font-serif text-2xl font-semibold text-on-primary sm:text-[1.75rem]">
                  {reason.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-on-primary-secondary sm:text-base">
                  {reason.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
