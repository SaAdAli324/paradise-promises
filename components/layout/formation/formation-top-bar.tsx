import Link from "next/link";
import { ArrowLeft, Mail, Phone } from "lucide-react";
import { SocialIconLinks } from "@/components/ui/social-icon-links";
import { siteConfig } from "@/config/site";
import { getFormationNavigationData } from "@/content/formation/formation-navigation";

export function FormationTopBar() {
  const nav = getFormationNavigationData();

  return (
    <div
      data-surface="dark"
      className="border-b border-border-gold-soft bg-primary-deep text-on-primary"
    >
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-2 text-xs sm:px-8">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
          {siteConfig.phones.map((phone) => (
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
                  className="transition-colors hover:text-gold-bright"
                >
                  {phone.display}
                </a>
              ) : (
                <span className="font-mono text-[11px]">{phone.display}</span>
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
            <SocialIconLinks items={siteConfig.socials} tone="dark" />
          </div>

          <Link
            href={nav.topBarCtaHref}
            className="inline-flex min-h-8 items-center rounded-[var(--radius-xs)] border border-gold bg-gold px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-primary-deep uppercase transition-colors hover:border-gold-bright hover:bg-gold-bright"
          >
            {nav.topBarCtaLabel}
          </Link>
        </div>
      </div>
    </div>
  );
}
