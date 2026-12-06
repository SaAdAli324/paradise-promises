import Link from "next/link";
import { ActionLink } from "@/components/ui/action-link";
import { DepartmentSeal } from "@/components/ui/department-seal";
import { siteConfig } from "@/config/site";
import { getGatewayHeaderMeta } from "@/content/gateway/gateway-content";

export function GatewayHeader() {
  const header = getGatewayHeaderMeta();

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="sticky top-0 z-[var(--z-header)] border-t-[3px] border-t-header-stripe border-b border-header-border bg-header-bg transition-colors duration-[var(--duration-base)] motion-reduce:transition-none"
    >
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <Link
          href="/"
          transitionTypes={["nav-back"]}
          className="group flex min-w-0 items-center gap-3 py-0.5 text-start"
        >
          <DepartmentSeal
            logo={siteConfig.logo}
            alt={siteConfig.logoAlt}
            monogram="PP"
            size="sm"
            logoFit="standard"
            preload
          />
          <span className="font-serif text-xl font-bold tracking-[0.06em] text-header-brand sm:text-2xl">
            {header.departmentName}
          </span>
        </Link>

        <div className="flex items-center gap-5">
          <span className="hidden text-[11px] font-semibold tracking-[0.2em] text-header-muted uppercase md:inline">
            {header.statusLabel}
          </span>
          <ActionLink
            href={header.backHref}
            variant="header-cta"
            transitionTypes={["nav-forward"]}
            className="min-h-10 px-4 py-2 text-[11px]"
          >
            {header.backLabel}
          </ActionLink>
        </div>
      </div>
    </header>
  );
}
