import { Accordion } from "@/components/ui/accordion";
import { ActionLink } from "@/components/ui/action-link";
import { PlaceholderFrame } from "@/components/ui/placeholder-frame";
import type { FormationHomeData } from "@/types/formation";

interface FormationFaqSectionProps {
  data: FormationHomeData["faq"];
}

export function FormationFaqSection({ data }: FormationFaqSectionProps) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-y border-border-subtle bg-card py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="text-start lg:col-span-7">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">
            {data.label}
          </p>
          <h2
            id="faq-heading"
            className="mt-3 font-serif text-3xl leading-[1.12] font-semibold tracking-tight text-primary sm:text-4xl"
          >
            {data.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">
            {data.intro}
          </p>

          <div className="mt-8">
            <Accordion items={data.items} />
          </div>
        </div>

        <div className="relative lg:sticky lg:top-24 lg:col-span-5">
          <PlaceholderFrame
            label={data.photoPlaceholderLabel}
            aspect="4/3"
            className="shadow-[var(--shadow-card)]"
          />

          <div
            data-surface="dark"
            className="relative z-10 mt-4 rounded-[var(--radius-md)] border border-border-gold-ring border-t-[3px] border-t-gold bg-primary p-7 text-start text-on-primary shadow-[var(--shadow-panel)] lg:-mt-10 lg:ms-6"
          >
            <h3 className="font-serif text-2xl font-semibold text-on-primary">
              {data.helpBoxHeading}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-on-primary-secondary">
              {data.helpBoxBody}
            </p>
            <div className="mt-6">
              <ActionLink href={data.helpBoxCtaHref} variant="gold">
                {data.helpBoxCtaLabel}
              </ActionLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
