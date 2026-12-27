import Link from "next/link";
import { TravelMobileDrawer } from "@/components/layout/travel/travel-mobile-drawer";
import { TravelNavDropdown } from "@/components/layout/travel/travel-nav-dropdown";
import { ActionLink } from "@/components/ui/action-link";
import { DepartmentSeal } from "@/components/ui/department-seal";
import { getDepartmentById } from "@/config/departments";
import { getTravelNavigationData } from "@/content/travel/travel-navigation";

export function TravelHeader() {
  const department = getDepartmentById("travel");
  const nav = getTravelNavigationData();
  const [homeLink, routesLink, contactLink] = nav.primaryLinks;

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="sticky top-0 z-[var(--z-header)] border-b border-header-border bg-header-bg shadow-[var(--shadow-card)] transition-colors duration-[var(--duration-base)] motion-reduce:transition-none"
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <Link
          href={department.href}
          className="group flex min-w-0 items-center gap-3 py-0.5 text-start"
        >
          <DepartmentSeal
            logo={department.logo}
            alt={department.logoAlt}
            logoFit={department.logoFit}
            monogram={department.monogram}
            size="sm"
            preload
          />
          <span className="truncate font-serif text-base leading-tight font-bold tracking-[0.03em] text-header-brand sm:text-lg">
            {department.shortName}
          </span>
        </Link>

        <nav
          aria-label="Travel primary navigation"
          className="hidden items-center gap-1 xl:flex 2xl:gap-2"
        >
          {homeLink ? (
            <Link
              href={homeLink.href}
              className="border-b-2 border-transparent px-2 py-1.5 text-[13px] font-semibold whitespace-nowrap text-header-outline-text transition-colors hover:border-gold-bright hover:text-header-brand"
            >
              {homeLink.label}
            </Link>
          ) : null}

          {nav.dropdowns.map((group) => (
            <TravelNavDropdown key={group.id} group={group} />
          ))}

          {routesLink ? (
            <Link
              href={routesLink.href}
              prefetch={false}
              className="border-b-2 border-transparent px-2 py-1.5 text-[13px] font-semibold whitespace-nowrap text-header-outline-text transition-colors hover:border-gold-bright hover:text-header-brand"
            >
              {routesLink.label}
            </Link>
          ) : null}

          {contactLink ? (
            <Link
              href={contactLink.href}
              prefetch={false}
              className="border-b-2 border-transparent px-2 py-1.5 text-[13px] font-semibold whitespace-nowrap text-header-outline-text transition-colors hover:border-gold-bright hover:text-header-brand"
            >
              {contactLink.label}
            </Link>
          ) : null}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <ActionLink
              href={nav.headerCtaHref}
              variant="header-cta"
              className="min-h-10 rounded-[var(--radius-pill)] px-5 py-2 text-[11px]"
            >
              {nav.headerCtaLabel}
            </ActionLink>
          </div>
          <TravelMobileDrawer nav={nav} brandName={department.shortName} />
        </div>
      </div>
    </header>
  );
}
