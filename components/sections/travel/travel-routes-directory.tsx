import { BrandIcon } from "@/components/ui/brand-icon";
import { buildWhatsAppHref } from "@/config/site";
import type { TravelRouteGroup } from "@/types/travel-pages";

interface TravelRoutesDirectoryProps {
  groups: readonly TravelRouteGroup[];
}

export function TravelRoutesDirectory({ groups }: TravelRoutesDirectoryProps) {
  return (
    <div className="space-y-16">
      {groups.map((group, groupIndex) => (
        <section
          key={group.id}
          aria-labelledby={`route-group-${group.id}`}
          className={
            groupIndex > 0 ? "border-t border-border-gold-soft pt-14" : undefined
          }
        >
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
              <div className="flex items-center gap-3 leading-none">
                <span aria-hidden="true" className="h-px w-8 bg-gold-text" />
                <span className="font-mono text-xs tracking-[0.18em] text-gold-text uppercase">
                  {group.eyebrow}
                </span>
              </div>
              <h2
                id={`route-group-${group.id}`}
                className="mt-4 font-serif text-2xl font-semibold text-primary sm:text-3xl"
              >
                {group.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {group.description}
              </p>
            </div>

            <div className="divide-y divide-border-gold-soft border-y border-border-gold-soft lg:col-span-8">
              {group.items.map((item) => {
                const whatsappHref = buildWhatsAppHref(item.whatsappPrefill, "travel");
                return (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0">
                      <span className="font-mono text-xs tracking-[0.14em] text-gold-text uppercase">
                        {item.code}
                      </span>
                      <h3 className="mt-1 font-serif text-xl font-semibold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                        {item.summary}
                      </p>
                    </div>

                    {whatsappHref.startsWith("https://") ? (
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-[var(--radius-pill)] border border-primary px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-on-primary"
                      >
                        <BrandIcon name="whatsapp" className="h-3.5 w-3.5" />
                        <span>Request quote</span>
                      </a>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
