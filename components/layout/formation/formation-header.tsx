import Link from "next/link";
import { FormationMobileDrawer } from "@/components/layout/formation/formation-mobile-drawer";
import { FormationNavDropdown } from "@/components/layout/formation/formation-nav-dropdown";
import { ActionLink } from "@/components/ui/action-link";
import { DepartmentSeal } from "@/components/ui/department-seal";
import { getDepartmentById } from "@/config/departments";
import { getFormationNavigationData } from "@/content/formation/formation-navigation";

export function FormationHeader() {
  const department = getDepartmentById("formation");
  const nav = getFormationNavigationData();
  const [homeLink, aboutLink, ...remainingLinks] = nav.primaryLinks;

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
          />
          <span className="font-serif text-lg leading-tight font-bold tracking-[0.04em] text-header-brand sm:text-xl">
            {department.name}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-2 xl:flex 2xl:gap-4"
        >
          {homeLink ? (
            <Link
              href={homeLink.href}
              className="border-b-2 border-gold px-2.5 py-1.5 text-[13px] font-semibold text-header-brand transition-colors hover:text-gold-bright"
            >
              {homeLink.label}
            </Link>
          ) : null}

          {aboutLink ? (
            <Link
              href={aboutLink.href}
              prefetch={false}
              className="border-b-2 border-transparent px-2.5 py-1.5 text-[13px] font-semibold text-header-outline-text transition-colors hover:border-gold/70 hover:text-gold-bright"
            >
              {aboutLink.label}
            </Link>
          ) : null}

          <FormationNavDropdown group={nav.servicesDropdown} />
          <FormationNavDropdown group={nav.licensesDropdown} />

          {remainingLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              className="border-b-2 border-transparent px-2.5 py-1.5 text-[13px] font-semibold text-header-outline-text transition-colors hover:border-gold/70 hover:text-gold-bright"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <ActionLink
              href={nav.headerCtaHref}
              variant="header-cta"
              className="min-h-10 px-4 py-2 text-[11px]"
            >
              {nav.headerCtaLabel}
            </ActionLink>
          </div>
          <FormationMobileDrawer nav={nav} />
        </div>
      </div>
    </header>
  );
}
