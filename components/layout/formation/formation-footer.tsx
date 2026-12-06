import Link from "next/link";
import { FormationFooterContact } from "@/components/layout/formation/formation-footer-contact";
import { DepartmentSeal } from "@/components/ui/department-seal";
import { SocialIconLinks } from "@/components/ui/social-icon-links";
import { getDepartmentById } from "@/config/departments";
import { getDepartmentContact, siteConfig } from "@/config/site";
import { getFormationNavigationData } from "@/content/formation/formation-navigation";

export function FormationFooter() {
  const department = getDepartmentById("formation");
  const contact = getDepartmentContact("formation");
  const nav = getFormationNavigationData();

  return (
    <footer className="border-t border-footer-border bg-footer-bg text-footer-text transition-colors duration-[var(--duration-base)] motion-reduce:transition-none">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 py-14 text-start sm:px-8 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Link
            href={department.href}
            className="group inline-flex items-center gap-3"
          >
            <DepartmentSeal
              logo={department.logo}
              alt={department.logoAlt}
              logoFit={department.logoFit}
              monogram={department.monogram}
              size="sm"
            />
            <span className="font-serif text-xl font-bold tracking-[0.03em] text-header-brand">
              {department.name}
            </span>
          </Link>

          <p className="mt-4 max-w-sm text-sm leading-relaxed text-footer-muted">
            {nav.footerTagline}
          </p>

          <div className="mt-5">
            <SocialIconLinks items={contact.socials} tone="footer" />
          </div>
        </div>

        <div className="lg:col-span-2">
          <h2 className="text-xs font-semibold tracking-[0.18em] text-gold-bright uppercase">
            {nav.footerLicenseHeading}
          </h2>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            {nav.licensesDropdown.items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  prefetch={false}
                  className="text-footer-muted transition-colors hover:text-footer-link-hover"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <h2 className="text-xs font-semibold tracking-[0.18em] text-gold-bright uppercase">
            {nav.footerServicesHeading}
          </h2>
          <ul className="mt-4 grid grid-cols-1 gap-x-5 gap-y-2 text-sm sm:grid-cols-2">
            {nav.servicesDropdown.items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  prefetch={false}
                  className="text-footer-muted transition-colors hover:text-footer-link-hover"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <FormationFooterContact heading={nav.footerContactHeading} />
      </div>

      <div className="border-t border-footer-border">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-5 text-xs text-footer-muted sm:px-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-start">
            <p>
              © {siteConfig.copyrightYear} {siteConfig.brandName}. All rights
              reserved.
            </p>
            <nav
              aria-label="Legal"
              className="flex flex-wrap items-center gap-x-3 gap-y-1"
            >
              {nav.footerLegalLinks.map((link) => (
                <span key={link.href} className="inline-flex items-center gap-3">
                  <span aria-hidden="true" className="text-footer-border">
                    |
                  </span>
                  <Link
                    href={link.href}
                    prefetch={false}
                    className="transition-colors hover:text-footer-link-hover"
                  >
                    {link.label}
                  </Link>
                </span>
              ))}
            </nav>
          </div>
          <Link
            href={nav.gatewayReturnHref}
            transitionTypes={["nav-back"]}
            className="font-semibold tracking-[0.12em] text-footer-text uppercase transition-colors hover:text-footer-link-hover"
          >
            {siteConfig.brandName} · {nav.gatewayReturnLabel}
          </Link>
        </div>
      </div>
    </footer>
  );
}
