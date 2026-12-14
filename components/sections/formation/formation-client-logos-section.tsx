import Image from "next/image";
import { Building2 } from "lucide-react";
import { FormationSectionHeader } from "@/components/sections/formation/formation-section-header";
import type { ClientsPageData } from "@/content/formation/clients-gallery-content";

interface FormationClientLogosSectionProps {
  logoGrid: ClientsPageData["logoGrid"];
}

/** Permissioned client logo grid with clean pending slots for upcoming releases. */
export function FormationClientLogosSection({
  logoGrid,
}: FormationClientLogosSectionProps) {
  const gridColsClass =
    logoGrid.slots.length === 3
      ? "sm:grid-cols-2 lg:grid-cols-3"
      : "sm:grid-cols-2 lg:grid-cols-4";

  return (
    <section aria-labelledby="client-logos-heading" className="bg-card py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <FormationSectionHeader
          id="client-logos-heading"
          eyebrow={logoGrid.eyebrow}
          heading={logoGrid.heading}
          intro={logoGrid.note}
        />

        <div className={`mt-12 grid auto-rows-fr grid-cols-1 gap-6 ${gridColsClass}`}>
          {logoGrid.slots.map((slot, index) =>
            slot.logo ? (
              <div
                key={slot.id}
                data-reveal="up"
                data-reveal-delay={String(Math.min(index, 3))}
                className="flex h-full flex-col justify-between rounded-[var(--radius-sm)] border border-border-strong/70 border-t-[3px] border-t-gold bg-card p-5 text-start shadow-[var(--shadow-card)]"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-xs)] bg-card">
                  <Image
                    src={slot.logo}
                    alt={slot.logoAlt ?? `${slot.label} logo`}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
                    className={
                      slot.trimEdge
                        ? "object-contain scale-[1.12] translate-y-[3%]"
                        : "object-contain p-1.5"
                    }
                  />
                </div>
                <div className="mt-4 border-t border-border-subtle pt-3.5">
                  <p className="font-serif text-base font-semibold text-primary">
                    {slot.label}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">{slot.sectorHint}</p>
                </div>
              </div>
            ) : (
              <div
                key={slot.id}
                data-reveal="up"
                data-reveal-delay={String(Math.min(index, 3))}
                className="flex h-full min-h-44 flex-col items-start justify-between rounded-[var(--radius-sm)] border border-dashed border-border-strong bg-page p-6 text-start"
              >
                <Building2
                  className="h-6 w-6 text-gold-text"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <div>
                  <p className="font-serif text-base font-semibold text-primary">
                    {slot.label}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">{slot.sectorHint}</p>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
