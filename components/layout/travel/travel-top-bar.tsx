import Link from "next/link";
import { ArrowLeftRight, Mail, Phone } from "lucide-react";
import { BrandIcon } from "@/components/ui/brand-icon";
import { SocialIconLinks } from "@/components/ui/social-icon-links";
import {
  buildWhatsAppHref,
  getDepartmentContact,
  siteConfig,
} from "@/config/site";
import { getTravelNavigationData } from "@/content/travel/travel-navigation";

export function TravelTopBar() {
  const contact = getDepartmentContact("travel");
  const nav = getTravelNavigationData();
  const whatsappHref = buildWhatsAppHref(nav.topBarCtaPrefill, "travel");

  return (
    <div
      data-surface="dark"
      className="border-b border-header-border bg-primary-deep text-on-primary"
    >
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-5 gap-y-2 px-5 py-2 sm:px-8">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs">
          {contact.phones.map((phone) => (
            <a
              key={phone.id}
              href={phone.href ?? "/travel/contact"}
              className="inline-flex items-center gap-1.5 text-on-primary-secondary transition-colors hover:text-gold-bright"
            >
              <Phone className="h-3.5 w-3.5 text-gold-bright" aria-hidden="true" />
              <span dir="ltr" className="font-mono text-[11px]">
                {phone.display}
              </span>
            </a>
          ))}

          <a
            href={siteConfig.contactEmailHref ?? "/travel/contact"}
            className="hidden items-center gap-1.5 text-on-primary-secondary transition-colors hover:text-gold-bright md:inline-flex"
          >
            <Mail className="h-3.5 w-3.5 text-gold-bright" aria-hidden="true" />
            <span className="font-mono text-[11px]">{siteConfig.contactEmail}</span>
          </a>
        </div>

        <div className="flex items-center gap-4 text-[11px] font-semibold tracking-[0.12em] uppercase">
          <SocialIconLinks items={contact.socials} tone="dark" />

          <Link
            href={nav.gatewayReturnHref}
            transitionTypes={["nav-back"]}
            className="hidden items-center gap-1.5 text-on-primary-muted transition-colors hover:text-gold-bright sm:inline-flex"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{nav.gatewayReturnLabel}</span>
          </Link>

          {whatsappHref.startsWith("https://") ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-gold-bright transition-colors hover:text-on-primary"
            >
              <BrandIcon name="whatsapp" className="h-3.5 w-3.5" />
              <span>{nav.topBarCtaLabel}</span>
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
