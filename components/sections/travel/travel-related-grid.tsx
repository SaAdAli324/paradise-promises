import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { TravelRelatedCardItem } from "@/types/travel-pages";

interface TravelRelatedGridProps {
  eyebrow: string;
  heading: string;
  items: readonly TravelRelatedCardItem[];
  surface?: "subtle" | "page";
}

export function TravelRelatedGrid({
  eyebrow,
  heading,
  items,
  surface = "subtle",
}: TravelRelatedGridProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="travel-related-heading"
      className={`border-t border-border-gold-soft py-16 lg:py-20 ${
        surface === "page" ? "bg-page" : "bg-subtle"
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 text-start sm:px-8 lg:px-12">
        <div className="mb-10 max-w-2xl">
          <div className="flex items-center gap-3 leading-none">
            <span aria-hidden="true" className="h-px w-8 bg-gold-text" />
            <span className="font-mono text-xs tracking-[0.18em] text-gold-text uppercase">
              {eyebrow}
            </span>
          </div>
          <h2
            id="travel-related-heading"
            className="mt-4 font-serif text-2xl font-semibold text-primary sm:text-3xl"
          >
            {heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              className="group flex flex-col justify-between rounded-[var(--radius-md)] border border-border-gold-soft border-t-2 border-t-gold bg-card p-6 shadow-[var(--shadow-card)] transition-colors hover:border-primary hover:bg-primary hover:text-on-primary"
            >
              <div>
                <span className="font-mono text-[11px] tracking-[0.14em] text-gold-text uppercase transition-colors group-hover:text-gold-bright">
                  {item.eyebrow}
                </span>
                <h3 className="mt-2 font-serif text-xl font-semibold text-primary transition-colors group-hover:text-on-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary transition-colors group-hover:text-on-primary-secondary">
                  {item.summary}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] text-primary uppercase transition-colors group-hover:text-gold-bright">
                <span>View details</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
