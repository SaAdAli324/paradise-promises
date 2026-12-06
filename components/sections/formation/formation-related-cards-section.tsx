import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FormationSectionHeader } from "@/components/sections/formation/formation-section-header";
import { getFormationIcon } from "@/lib/formation-icons";
import type { FormationIconKey } from "@/types/formation";

export interface RelatedCardItem {
  slug: string;
  href: string;
  title: string;
  description: string;
  icon: FormationIconKey;
}

interface FormationRelatedCardsSectionProps {
  id: string;
  eyebrow: string;
  heading: string;
  ctaLabel: string;
  ctaHref: string;
  items: readonly RelatedCardItem[];
}

/** Shared 3-card linked section used at the bottom of Service and License templates. */
export function FormationRelatedCardsSection({
  id,
  eyebrow,
  heading,
  ctaLabel,
  ctaHref,
  items,
}: FormationRelatedCardsSectionProps) {
  return (
    <section aria-labelledby={id} className="bg-card py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <FormationSectionHeader
          id={id}
          eyebrow={eyebrow}
          heading={heading}
          ctaLabel={ctaLabel}
          ctaHref={ctaHref}
        />

        <div className="mt-12 grid auto-rows-fr grid-cols-1 gap-6 md:grid-cols-3">
          {items.map((rel, index) => {
            const Icon = getFormationIcon(rel.icon);
            return (
              <div
                key={rel.slug}
                data-reveal="up"
                data-reveal-delay={String(index)}
                className="h-full"
              >
                <Link
                  href={rel.href}
                  prefetch={false}
                  className="group flex h-full flex-col justify-between rounded-[var(--radius-sm)] border border-border-strong/60 bg-card p-7 text-start shadow-[var(--shadow-card)] transition-colors hover:border-primary hover:bg-primary"
                >
                  <div>
                    <div className="flex items-start justify-between">
                      <Icon
                        className="h-7 w-7 text-gold-text transition-colors group-hover:text-gold-bright"
                        strokeWidth={1.65}
                        aria-hidden="true"
                      />
                      <ArrowUpRight
                        className="h-4 w-4 text-ink-muted transition-colors group-hover:text-gold-bright"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-semibold text-primary transition-colors group-hover:text-on-primary">
                      {rel.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary transition-colors group-hover:text-on-primary-secondary">
                      {rel.description}
                    </p>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
