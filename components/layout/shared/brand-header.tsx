import type { StaticImageData } from "next/image";
import Link from "next/link";
import { ActionLink } from "@/components/ui/action-link";
import { DepartmentSeal } from "@/components/ui/department-seal";
import type { LogoFit } from "@/types/department";

interface BrandHeaderProps {
  brandName: string;
  homeHref: string;
  logo?: StaticImageData | null;
  logoAlt?: string;
  logoFit?: LogoFit;
  monogram?: string;
  contextLabel: string;
  actionHref?: string;
  actionLabel?: string;
  actionTransitionTypes?: string[];
}

export function BrandHeader({
  brandName,
  homeHref,
  logo = null,
  logoAlt = "",
  logoFit = "standard",
  monogram,
  contextLabel,
  actionHref,
  actionLabel,
  actionTransitionTypes,
}: BrandHeaderProps) {
  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="sticky top-0 z-[var(--z-header)] border-t-[3px] border-t-header-stripe border-b border-header-border bg-header-bg transition-colors duration-[var(--duration-base)] motion-reduce:transition-none"
    >
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link
          href={homeHref}
          transitionTypes={["nav-back"]}
          className="group flex min-w-0 items-center gap-3 py-0.5 text-start"
        >
          <DepartmentSeal
            logo={logo}
            alt={logoAlt}
            logoFit={logoFit}
            monogram={monogram}
            size="sm"
          />
          <span className="font-serif text-lg leading-tight font-bold tracking-[0.04em] text-header-brand sm:text-xl">
            {brandName}
          </span>
        </Link>

        <div className="flex items-center gap-5">
          <span className="hidden text-[11px] font-semibold tracking-[0.18em] text-header-muted uppercase md:inline">
            {contextLabel}
          </span>
          {actionHref && actionLabel ? (
            <ActionLink
              href={actionHref}
              variant="header-outline"
              transitionTypes={actionTransitionTypes}
              className="min-h-10 px-4 py-2 text-[11px]"
            >
              {actionLabel}
            </ActionLink>
          ) : null}
        </div>
      </div>
    </header>
  );
}
