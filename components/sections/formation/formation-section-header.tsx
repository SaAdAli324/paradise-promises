import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface FormationSectionHeaderProps {
  id: string;
  eyebrow: string;
  heading: string;
  intro?: string;
  ctaLabel?: string;
  ctaHref?: string;
  surface?: "light" | "dark";
}

/** Editorial section heading block with optional intro and trailing CTA button. */
export function FormationSectionHeader({
  id,
  eyebrow,
  heading,
  intro,
  ctaLabel,
  ctaHref,
  surface = "light",
}: FormationSectionHeaderProps) {
  const isDark = surface === "dark";

  return (
    <div
      data-reveal="up"
      className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between"
    >
      <div className="max-w-2xl text-start">
        <div className="inline-flex items-center gap-3">
          <span
            aria-hidden="true"
            className={`h-px w-8 ${isDark ? "bg-gold" : "bg-gold-text"}`}
          />
          <p
            className={`text-[11px] font-semibold tracking-[0.24em] uppercase ${
              isDark ? "text-gold-bright" : "text-gold-text"
            }`}
          >
            {eyebrow}
          </p>
        </div>

        <h2
          id={id}
          className={`mt-5 font-serif text-3xl leading-[1.08] font-semibold tracking-[-0.02em] sm:text-4xl lg:text-[2.75rem] ${
            isDark ? "text-on-primary" : "text-primary"
          }`}
        >
          {heading}
        </h2>

        {intro ? (
          <p
            className={`mt-4 text-base leading-relaxed ${
              isDark ? "text-on-primary-secondary" : "text-ink-secondary"
            }`}
          >
            {intro}
          </p>
        ) : null}
      </div>

      {ctaLabel && ctaHref ? (
        <Link
          href={ctaHref}
          prefetch={false}
          className={`group inline-flex min-h-12 shrink-0 items-center justify-center gap-2.5 rounded-[var(--radius-xs)] px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase transition-colors ${
            isDark
              ? "bg-gold text-primary-deep hover:bg-gold-bright"
              : "bg-primary text-on-primary hover:bg-primary-hover"
          }`}
        >
          <span>{ctaLabel}</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-[var(--duration-fast)] group-hover:-translate-y-0.5 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </Link>
      ) : null}
    </div>
  );
}
