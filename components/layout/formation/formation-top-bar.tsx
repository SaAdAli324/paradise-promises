import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail, Phone } from "lucide-react";
import { SocialIconLinks } from "@/components/ui/social-icon-links";
import { getDepartmentContact, siteConfig } from "@/config/site";
import { getFormationNavigationData } from "@/content/formation/formation-navigation";

export function FormationTopBar() {
  const nav = getFormationNavigationData();
  const contact = getDepartmentContact("formation");

  return (
    <div
      data-surface="dark"
      className="border-b border-border-gold-soft bg-primary-deep text-on-primary"
    >
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-2 text-xs sm:px-8">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
          {contact.phones.map((phone) => (
            <span
              key={phone.id}
              className="inline-flex items-center gap-1.5 text-on-primary-secondary"
            >
              <Phone
                className="h-3.5 w-3.5 shrink-0 text-gold-bright"
                aria-hidden="true"
              />
              {phone.href ? (
                <a
                  href={phone.href}
                  dir="ltr"
                  className="transition-colors hover:text-gold-bright"
                >
                  {phone.display}
                </a>
              ) : (
                <span dir="ltr" className="font-mono text-[11px]">
                  {phone.display}
                </span>
              )}
            </span>
          ))}

          <span className="hidden items-center gap-1.5 text-on-primary-secondary md:inline-flex">
            <Mail
              className="h-3.5 w-3.5 shrink-0 text-gold-bright"
              aria-hidden="true"
            />
            {siteConfig.contactEmailHref ? (
              <a
                href={siteConfig.contactEmailHref}
                className="transition-colors hover:text-gold-bright"
              >
                {siteConfig.contactEmail}
              </a>
            ) : (
              <span className="font-mono text-[11px]">
                {siteConfig.contactEmail}
              </span>
            )}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            href={nav.gatewayReturnHref}
            transitionTypes={["nav-back"]}
            className="hidden items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-on-primary-muted uppercase transition-colors hover:text-gold-bright sm:inline-flex"
          >
            <ArrowLeft className="h-3 w-3 rtl:rotate-180" aria-hidden="true" />
            <span>{nav.gatewayReturnLabel}</span>
          </Link>

          <div className="hidden lg:block">
            <SocialIconLinks items={contact.socials} tone="dark" />
          </div>

          <Link
            href={nav.topBarCtaHref}
            className="group inline-flex min-h-7 items-center gap-1 border-b border-gold/60 pb-0.5 text-[11px] font-semibold tracking-[0.14em] text-gold-bright uppercase transition-colors hover:border-gold-bright hover:text-on-primary"
          >
            <span>{nav.topBarCtaLabel}</span>
            <ArrowUpRight
              className="h-3 w-3 transition-transform duration-[var(--duration-fast)] group-hover:-translate-y-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
