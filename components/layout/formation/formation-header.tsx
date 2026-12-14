import { Suspense } from "react";
import Link from "next/link";
import { FormationMobileDrawer } from "@/components/layout/formation/formation-mobile-drawer";
import { FormationNavDropdown } from "@/components/layout/formation/formation-nav-dropdown";
import { FormationNavLink } from "@/components/layout/formation/formation-nav-link";
import { ActionLink } from "@/components/ui/action-link";
import { DepartmentSeal } from "@/components/ui/department-seal";
import { getDepartmentById } from "@/config/departments";
import { getFormationNavigationData } from "@/content/formation/formation-navigation";

export function FormationHeader() {
  const department = getDepartmentById("formation");
  const nav = getFormationNavigationData();
  const [homeLink, aboutLink, ...remainingLinks] = nav.primaryLinks;

  function renderNavLink(item: (typeof nav.primaryLinks)[number]) {
    const fallback = (
      <Link
        href={item.href}
        prefetch={false}
        className="border-b-2 border-transparent px-2 py-1.5 text-[13px] font-semibold whitespace-nowrap text-header-outline-text"
      >
        {item.label}
      </Link>
    );

    return (
      <Suspense key={item.href} fallback={fallback}>
        <FormationNavLink href={item.href} label={item.label} />
      </Suspense>
    );
  }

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
          <span className="font-serif text-lg leading-tight font-bold tracking-[0.04em] whitespace-nowrap text-header-brand sm:text-xl">
            {department.name}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 xl:flex 2xl:gap-2.5"
        >
          {homeLink ? renderNavLink(homeLink) : null}
          {aboutLink ? renderNavLink(aboutLink) : null}

          <FormationNavDropdown group={nav.servicesDropdown} />
          <FormationNavDropdown group={nav.licensesDropdown} />

          {remainingLinks.map((item) => renderNavLink(item))}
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
          <FormationMobileDrawer nav={nav} brandName={department.name} />
        </div>
      </div>
    </header>
  );
}
