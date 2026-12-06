import { getFormationIcon } from "@/lib/formation-icons";
import type { FormationHomeData } from "@/types/formation";

interface FormationHeroAuthoritiesPanelProps {
  portals: FormationHomeData["hero"]["authorityPortals"];
}

export function FormationHeroAuthoritiesPanel({
  portals,
}: FormationHeroAuthoritiesPanelProps) {
  return (
    <ul className="grid auto-rows-fr grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-4 xl:gap-5">
      {portals.map((portal) => {
        const Icon = getFormationIcon(portal.icon);

        return (
          <li
            key={portal.name}
            className="group relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-sm)] border border-border-strong/70 bg-card px-5 py-5 text-start shadow-[var(--shadow-panel)] transition-[transform,border-color,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-standard)] hover:-translate-y-1 hover:border-gold hover:shadow-[var(--shadow-panel-hover)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:last:col-span-2 md:last:col-span-1 xl:px-6 xl:py-5"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gold"
            />
            <Icon
              className="h-6 w-6 shrink-0 text-gold-text transition-colors duration-[var(--duration-base)] group-hover:text-primary"
              strokeWidth={1.65}
              aria-hidden="true"
            />
            <div className="mt-3.5">
              <p className="font-serif text-base leading-snug font-semibold text-primary xl:text-[1.0625rem]">
                {portal.name}
              </p>
              <p className="mt-1 text-xs leading-snug text-ink-secondary">
                {portal.subtitle}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
