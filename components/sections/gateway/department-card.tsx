import Image from "next/image";
import { GatewayLaunchCard } from "@/components/sections/gateway/gateway-launch-card";
import { DepartmentSeal } from "@/components/ui/department-seal";
import { StatusBadge } from "@/components/ui/status-badge";
import type { GatewayDepartmentCardContent } from "@/types/department";

interface DepartmentCardProps {
  card: GatewayDepartmentCardContent;
  staggerIndex: number;
}

const staggerClasses = [
  "pp-reveal-stagger-0",
  "pp-reveal-stagger-1",
  "pp-reveal-stagger-2",
] as const;

export function DepartmentCard({ card, staggerIndex }: DepartmentCardProps) {
  const { department, categoryLabel, description, ctaLabel } = card;
  const isActive = department.status === "active";
  const revealClass = staggerClasses[staggerIndex] ?? "pp-reveal";

  return (
    <GatewayLaunchCard
      departmentId={department.id}
      href={department.href}
      className={`group relative flex min-h-[380px] min-w-0 basis-0 flex-col justify-between overflow-hidden rounded-[var(--radius-md)] border border-border-primary-subtle bg-primary-deep text-start shadow-[var(--shadow-panel)] lg:transition-[flex-grow,border-color,box-shadow] lg:duration-[var(--duration-accordion)] lg:ease-[var(--ease-silky)] hover:border-gold hover:shadow-[var(--shadow-panel-hover)] focus-visible:border-gold motion-reduce:transition-none sm:min-h-[420px] lg:min-h-0 ${revealClass} ${
        isActive
          ? "lg:flex-[1.3] lg:hover:flex-[1.72] lg:focus-visible:flex-[1.72]"
          : "lg:flex-1 lg:hover:flex-[1.58] lg:focus-visible:flex-[1.58]"
      }`}
    >
      <span
        aria-hidden="true"
        className={`pp-origin-inline-start pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] bg-gold transition-transform duration-[var(--duration-accordion)] ease-[var(--ease-silky)] motion-reduce:transition-none ${
          isActive
            ? "scale-x-100"
            : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"
        }`}
      />

      <Image
        src={department.showcaseImage}
        alt={department.showcaseImageAlt}
        fill
        sizes="(max-width: 1023px) 100vw, 36vw"
        placeholder="blur"
        preload={staggerIndex === 0}
        className="object-cover object-center transition-transform duration-[760ms] ease-[var(--ease-silky)] group-hover:scale-[1.05] group-focus-visible:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />

      <div
        aria-hidden="true"
        className="pp-panel-scrim pointer-events-none absolute inset-0 opacity-100 transition-opacity duration-[var(--duration-accordion)] ease-[var(--ease-silky)] group-hover:opacity-80 group-focus-visible:opacity-80 motion-reduce:transition-none"
      />

      <div className="relative z-10 flex items-start justify-between gap-3 p-5 sm:p-6">
        <DepartmentSeal
          logo={department.logo}
          alt={department.logoAlt}
          monogram={department.monogram}
          logoFit={department.logoFit}
          size="md"
          preload={staggerIndex === 0}
        />

        <div className="flex flex-col items-end gap-2">
          <StatusBadge
            status={department.status}
            label={department.statusLabel}
            surface="photo"
          />
          <span className="font-mono text-xs font-semibold tracking-[0.22em] text-gold-bright">
            {department.indexLabel}
          </span>
        </div>
      </div>

      <div className="relative z-10 mt-auto p-5 pt-14 sm:p-6 sm:pt-16">
        <p className="text-[11px] font-semibold tracking-[0.2em] text-gold-bright uppercase">
          {categoryLabel}
        </p>

        <h2 className="mt-2 font-serif text-2xl leading-[1.12] font-semibold tracking-tight text-on-primary sm:text-[1.75rem] xl:text-[1.95rem]">
          {department.name}
        </h2>

        {department.arabicName ? (
          <p
            lang="ar"
            dir="rtl"
            className="mt-1 text-sm font-medium text-gold-bright"
          >
            {department.arabicName}
          </p>
        ) : null}

        <p className="mt-2.5 line-clamp-3 min-h-[3.75rem] max-w-md text-sm leading-relaxed text-on-primary-secondary">
          {description}
        </p>

        <div className="mt-5">
          <span
            className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-[var(--radius-sm)] px-5 py-2.5 text-xs font-semibold tracking-[0.15em] uppercase transition-colors duration-[300ms] ease-[var(--ease-silky)] motion-reduce:transition-none ${
              isActive
                ? "border border-gold bg-gold text-primary-deep group-hover:border-gold-bright group-hover:bg-gold-bright"
                : "border border-border-white-soft bg-primary-deep/75 text-on-primary group-hover:border-card group-hover:bg-card group-hover:text-primary-deep"
            }`}
          >
            <span className="truncate">{ctaLabel}</span>
            <span
              aria-hidden="true"
              className={`pp-origin-inline-start h-0.5 w-6 shrink-0 transition-transform duration-[450ms] ease-[var(--ease-silky)] group-hover:scale-x-150 motion-reduce:transition-none motion-reduce:group-hover:scale-x-100 ${
                isActive
                  ? "bg-primary-deep"
                  : "bg-gold-bright group-hover:bg-primary-deep"
              }`}
            />
          </span>
        </div>
      </div>
    </GatewayLaunchCard>
  );
}
