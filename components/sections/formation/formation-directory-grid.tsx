import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FormationSectionHeader } from "@/components/sections/formation/formation-section-header";
import { getFormationIcon } from "@/lib/formation-icons";
import type { FormationIconKey } from "@/types/formation";

export interface DirectoryCardItem {
  slug: string;
  href: string;
  title: string;
  description: string;
  icon: FormationIconKey;
  badgeText?: string;
  featured?: boolean;
}

interface FormationDirectoryGridProps {
  id: string;
  eyebrow: string;
  heading: string;
  intro?: string;
  items: readonly DirectoryCardItem[];
  ctaLabel?: string;
}

interface CardTone {
  card: string;
  bar: string;
  icon: string;
  arrow: string;
  badge: string;
  title: string;
  desc: string;
  cta: string;
}

const TONES: Record<"default" | "featured", CardTone> = {
  default: {
    card: "border-border-strong/60 bg-card hover:border-primary hover:bg-primary",
    bar: "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100",
    icon: "text-gold-text group-hover:text-gold-bright",
    arrow: "text-ink-muted group-hover:text-gold-bright",
    badge: "text-ink-muted group-hover:text-gold-bright",
    title: "text-primary group-hover:text-on-primary",
    desc: "text-ink-secondary group-hover:text-on-primary-secondary",
    cta: "text-primary group-hover:text-gold-bright",
  },
  featured: {
    card: "border-primary bg-primary hover:border-border-strong/60 hover:bg-card",
    bar: "scale-x-100 group-hover:scale-x-0 group-focus-visible:scale-x-0",
    icon: "text-gold-bright group-hover:text-gold-text",
    arrow: "text-gold-bright group-hover:text-ink-muted",
    badge: "text-gold-bright group-hover:text-ink-muted",
    title: "text-on-primary group-hover:text-primary",
    desc: "text-on-primary-secondary group-hover:text-ink-secondary",
    cta: "text-gold-bright group-hover:text-primary",
  },
};

/** Equal-height split card directory supporting flagship active + inverted hover states. */
export function FormationDirectoryGrid({
  id,
  eyebrow,
  heading,
  intro,
  items,
  ctaLabel = "Explore guide",
}: FormationDirectoryGridProps) {
  return (
    <section aria-labelledby={id} className="bg-card py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <FormationSectionHeader id={id} eyebrow={eyebrow} heading={heading} intro={intro} />

        <div className="mt-12 grid auto-rows-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {items.map((item, index) => {
            const Icon = getFormationIcon(item.icon);
            const tone = item.featured ? TONES.featured : TONES.default;

            return (
              <div
                key={item.slug}
                data-reveal="up"
                data-reveal-delay={String(index % 3)}
                className="h-full"
              >
                <Link
                  href={item.href}
                  prefetch={false}
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-sm)] border p-8 text-start shadow-[var(--shadow-card)] transition-colors duration-[var(--duration-base)] motion-reduce:transition-none ${tone.card}`}
                >
                  <span
                    aria-hidden="true"
                    className={`pp-origin-inline-start pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gold transition-transform duration-[var(--duration-base)] motion-reduce:transition-none ${tone.bar}`}
                  />
                  <div>
                    <div className="flex items-start justify-between">
                      <Icon className={`h-8 w-8 shrink-0 transition-colors ${tone.icon}`} strokeWidth={1.65} aria-hidden="true" />
                      <ArrowUpRight className={`h-4 w-4 transition-[transform,color] group-hover:-translate-y-0.5 ${tone.arrow}`} aria-hidden="true" />
                    </div>
                    {item.badgeText ? (
                      <p className={`mt-4 text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors ${tone.badge}`}>
                        {item.badgeText}
                      </p>
                    ) : null}
                    <h3 className={`mt-4 font-serif text-2xl leading-snug font-semibold transition-colors ${tone.title}`}>
                      {item.title}
                    </h3>
                    <p className={`mt-3 text-sm leading-relaxed transition-colors ${tone.desc}`}>
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center gap-4 pt-2">
                    <span aria-hidden="true" className="h-px w-8 bg-gold" />
                    <span className={`text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors ${tone.cta}`}>
                      {ctaLabel}
                    </span>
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
