import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { BrandIcon } from "@/components/ui/brand-icon";
import type { TestimonialItem } from "@/types/formation";

interface FormationReviewCardProps {
  item: TestimonialItem;
  verifyHref: string | null;
  revealDelay?: number;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "PF";
  if (parts.length === 1) return (parts[0] ?? "PF").slice(0, 2).toUpperCase();
  return `${parts[0]?.[0] ?? ""}${parts[parts.length - 1]?.[0] ?? ""}`.toUpperCase();
}

/** Standard client review card with profile circle and Facebook verification link. */
export function FormationReviewCard({
  item,
  verifyHref,
  revealDelay = 0,
}: FormationReviewCardProps) {
  const initials = getInitials(item.clientName);

  const cardBody = (
    <>
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <span
              aria-hidden="true"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-gold bg-primary font-serif text-base font-semibold tracking-wide text-gold-bright shadow-[var(--shadow-card)]"
            >
              {initials}
            </span>
            <div className="min-w-0">
              <p className="font-serif text-lg leading-snug font-semibold text-primary">
                {item.clientName}
              </p>
              <p className="mt-0.5 text-xs text-ink-secondary">
                {item.clientRole}
              </p>
            </div>
          </div>

          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-card text-primary transition-colors group-hover:border-gold group-hover:text-gold-text"
          >
            <BrandIcon name="facebook" className="h-3.5 w-3.5" />
          </span>
        </div>

        <blockquote className="mt-6 font-serif text-lg leading-[1.65] text-primary sm:text-xl">
          {`“${item.quote}”`}
        </blockquote>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-gold-text uppercase">
          <BadgeCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{item.ratingLabel}</span>
        </span>

        {verifyHref ? (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.14em] text-primary uppercase transition-colors group-hover:text-gold-text">
            <span>Verify on Facebook</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-[var(--duration-fast)] group-hover:-translate-y-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </span>
        ) : null}
      </div>
    </>
  );

  const cardClasses =
    "group flex h-full flex-col justify-between rounded-[var(--radius-sm)] border border-border-strong/60 border-t-[3px] border-t-gold bg-page p-7 text-start shadow-[var(--shadow-card)] transition-[transform,border-color,box-shadow] duration-[var(--duration-base)] hover:-translate-y-1 hover:border-gold hover:shadow-[var(--shadow-panel)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 lg:p-8";

  return (
    <div data-reveal="up" data-reveal-delay={String(revealDelay)} className="h-full">
      {verifyHref ? (
        <a
          href={verifyHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Verify ${item.clientName}'s review on Paradise Formations Facebook page`}
          className={cardClasses}
        >
          {cardBody}
        </a>
      ) : (
        <article className={cardClasses}>{cardBody}</article>
      )}
    </div>
  );
}
