import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandIcon } from "@/components/ui/brand-icon";
import { buildWhatsAppHref } from "@/config/site";
import type { TravelVehicleDetail } from "@/types/travel-pages";

interface FleetGroup {
  readonly id: string;
  readonly label: string;
  readonly vehicles: readonly TravelVehicleDetail[];
}

interface TravelFleetDirectoryProps {
  groups: readonly FleetGroup[];
}

export function TravelFleetDirectory({ groups }: TravelFleetDirectoryProps) {
  return (
    <div className="space-y-16">
      {groups.map((group, groupIndex) => (
        <section
          key={group.id}
          aria-labelledby={`fleet-group-${group.id}`}
          className={groupIndex > 0 ? "border-t border-border-gold-soft pt-14" : undefined}
        >
          <div className="mb-8 flex items-center gap-3 leading-none">
            <span aria-hidden="true" className="h-px w-8 bg-gold-text" />
            <h2 id={`fleet-group-${group.id}`} className="font-serif text-2xl font-semibold text-primary sm:text-3xl">
              {group.label}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {group.vehicles.map((vehicle) => {
              const whatsappHref = buildWhatsAppHref(vehicle.whatsappPrefill, "travel");
              const featured = Boolean(vehicle.featured);
              const quickSpecs = vehicle.specs.slice(0, 2);
              return (
                <article
                  key={vehicle.slug}
                  data-surface={featured ? "dark" : undefined}
                  className={`group flex flex-col justify-between rounded-[var(--radius-md)] border p-5 transition-colors ${
                    featured
                      ? "border-primary bg-primary text-on-primary shadow-[var(--shadow-panel)]"
                      : "border-border-gold-soft bg-card text-ink shadow-[var(--shadow-card)]"
                  }`}
                >
                  <div>
                    <Link href={`/travel/fleet/${vehicle.slug}`} prefetch={false} className="relative block aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-sm)]">
                      <Image
                        src={vehicle.image}
                        alt={vehicle.imageAlt}
                        fill
                        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        placeholder="blur"
                        className="object-cover transition-transform duration-[var(--duration-slow)] group-hover:scale-105 motion-reduce:transition-none"
                      />
                    </Link>

                    <span className={`mt-4 block font-mono text-[11px] tracking-[0.14em] uppercase ${featured ? "text-gold-bright" : "text-gold-text"}`}>
                      {vehicle.tagline}
                    </span>
                    <h3 className={`mt-1.5 font-serif text-xl font-semibold ${featured ? "text-on-primary" : "text-primary"}`}>
                      <Link href={`/travel/fleet/${vehicle.slug}`} prefetch={false}>
                        {vehicle.name}
                      </Link>
                    </h3>
                    <p className={`mt-2 text-sm leading-relaxed ${featured ? "text-on-primary-secondary" : "text-ink-secondary"}`}>
                      {vehicle.shortSummary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {quickSpecs.map((spec) => (
                        <span
                          key={spec.label}
                          className={`rounded-[var(--radius-pill)] border px-2.5 py-1 text-[11px] font-medium ${
                            featured
                              ? "border-gold/35 bg-primary-deep/65 text-on-primary-secondary"
                              : "border-border-gold-soft bg-page text-ink-secondary"
                          }`}
                        >
                          {spec.value}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className={`mt-5 flex items-center justify-between border-t pt-4 ${featured ? "border-gold/30" : "border-border-gold-soft"}`}>
                    <Link
                      href={`/travel/fleet/${vehicle.slug}`}
                      prefetch={false}
                      className={`inline-flex items-center gap-1 text-xs font-semibold tracking-[0.1em] uppercase ${
                        featured ? "text-gold-bright hover:text-on-primary" : "text-primary hover:text-gold-text"
                      }`}
                    >
                      <span>Specs &amp; overview</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    {whatsappHref.startsWith("https://") ? (
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                          featured ? "text-on-primary hover:text-gold-bright" : "text-gold-text hover:text-primary"
                        }`}
                      >
                        <BrandIcon name="whatsapp" className="h-3.5 w-3.5" />
                        <span>Quote</span>
                      </a>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
