import Link from "next/link";
import { TravelFooterContact } from "@/components/layout/travel/travel-footer-contact";
import { DepartmentSeal } from "@/components/ui/department-seal";
import { SocialIconLinks } from "@/components/ui/social-icon-links";
import { getDepartmentById } from "@/config/departments";
import { getDepartmentContact, siteConfig } from "@/config/site";
import { getTravelNavigationData } from "@/content/travel/travel-navigation";

export function TravelFooter() {
  const department = getDepartmentById("travel");
  const contact = getDepartmentContact("travel");
  const nav = getTravelNavigationData();

  return (
    <footer
      data-surface="dark"
      className="border-t border-footer-border bg-footer-bg text-footer-text"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-16 text-start sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Link href={department.href} className="inline-flex items-center gap-3">
              <DepartmentSeal
                logo={department.logo}
                alt={department.logoAlt}
                logoFit={department.logoFit}
                monogram={department.monogram}
                size="sm"
              />
              <span className="font-serif text-lg font-bold tracking-[0.03em] text-header-brand">
                {department.shortName}
              </span>
            </Link>

            <p className="mt-5 text-sm leading-relaxed text-footer-muted">
              {nav.footerTagline}
            </p>

            <div className="mt-5">
              <SocialIconLinks items={contact.socials} tone="footer" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 lg:col-span-6">
            {nav.footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="text-xs font-semibold tracking-[0.2em] text-gold-bright uppercase">
                  {column.title}
                </h3>
                <ul className="mt-5 space-y-2.5 text-sm">
                  {column.links.map((item) => (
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
            ))}
          </div>

          <div className="lg:col-span-3">
            <TravelFooterContact />
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-footer-border pt-7 text-xs text-footer-muted sm:flex-row sm:items-center">
          <p>
            © {siteConfig.copyrightYear} {department.name} · Part of{" "}
            {siteConfig.groupName}
          </p>

          <nav aria-label="Travel legal links" className="flex flex-wrap gap-x-6 gap-y-2">
            {nav.legalLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                className="transition-colors hover:text-footer-link-hover"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
