import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { DepartmentSeal } from "@/components/ui/department-seal";
import { SocialIconLinks } from "@/components/ui/social-icon-links";
import { getDepartmentById } from "@/config/departments";
import { siteConfig } from "@/config/site";
import { getFormationNavigationData } from "@/content/formation/formation-navigation";

export function FormationFooter() {
  const department = getDepartmentById("formation");
  const nav = getFormationNavigationData();

  return (
    <footer className="border-t border-footer-border bg-footer-bg text-footer-text transition-colors duration-[var(--duration-base)] motion-reduce:transition-none">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 py-14 text-start sm:px-8 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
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
            <SocialIconLinks items={siteConfig.socials} tone="footer" />
          </div>
        </div>

        <div className="lg:col-span-2">
          <h2 className="text-xs font-semibold tracking-[0.18em] text-gold-bright uppercase">
            {nav.footerLicenseHeading}
          </h2>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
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

        <div className="lg:col-span-3">
          <h2 className="text-xs font-semibold tracking-[0.18em] text-gold-bright uppercase">
            {nav.footerServicesHeading}
          </h2>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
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

        <div className="lg:col-span-3">
          <h2 className="text-xs font-semibold tracking-[0.18em] text-gold-bright uppercase">
            {nav.footerContactHeading}
          </h2>
          <ul className="mt-4 flex flex-col gap-3.5 text-sm text-footer-muted">
            {siteConfig.phones.map((phone) => (
              <li key={phone.id} className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright"
                  aria-hidden="true"
                />
                {phone.href ? (
                  <a
                    href={phone.href}
                    className="transition-colors hover:text-footer-link-hover"
                  >
                    {phone.display}
                  </a>
                ) : (
                  <span className="font-mono text-xs">{phone.display}</span>
                )}
              </li>
            ))}

            {siteConfig.offices.map((office) => (
              <li key={office.id} className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-footer-text">
                    {office.label}
                  </span>
                  <span className="text-xs leading-relaxed">
                    {office.address}
                  </span>
                  {office.mapUrl ? (
                    <a
                      href={office.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-gold-bright hover:underline"
                    >
                      <span>{office.mapLabel}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-gold-bright">
                      {office.mapLabel}
                    </span>
                  )}
                </div>
              </li>
            ))}

            <li className="flex items-start gap-2.5">
              <Mail
                className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright"
                aria-hidden="true"
              />
              {siteConfig.contactEmailHref ? (
                <a
                  href={siteConfig.contactEmailHref}
                  className="transition-colors hover:text-footer-link-hover"
                >
                  {siteConfig.contactEmail}
                </a>
              ) : (
                <span className="font-mono text-xs">
                  {siteConfig.contactEmail}
                </span>
              )}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-footer-border">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-5 text-xs text-footer-muted sm:px-8 md:flex-row md:items-center md:justify-between">
          <p className="text-start">
            © {siteConfig.copyrightYear} {department.name} ·{" "}
            {nav.footerCopyrightNote}
          </p>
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
