import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { BrandIcon } from "@/components/ui/brand-icon";
import { EditorialMediaFrame } from "@/components/ui/editorial-media-frame";
import { SocialIconLinks } from "@/components/ui/social-icon-links";
import {
  buildWhatsAppHref,
  getDepartmentContact,
  siteConfig,
} from "@/config/site";
import { groupOfficeMedia } from "@/content/shared/group-team-data";

export function TravelContactDetails() {
  const contact = getDepartmentContact("travel");
  const office = siteConfig.offices[0];
  const whatsappHref = buildWhatsAppHref(
    "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like to book private transport in Saudi Arabia.",
    "travel"
  );

  return (
    <aside className="space-y-6 rounded-[var(--radius-md)] border border-border-gold-soft border-t-[3px] border-t-gold bg-page p-7 text-start">
      <EditorialMediaFrame
        image={groupOfficeMedia.madinahReception.image}
        alt={groupOfficeMedia.madinahReception.alt}
        placeholderLabel="Madinah Office"
        aspect="16/9"
        sizes="(max-width: 1023px) 100vw, 40vw"
      />

      <div>
        <span className="font-mono text-xs tracking-[0.16em] text-gold-text uppercase">
          Direct Travel Desk
        </span>
        <h2 className="mt-2 font-serif text-2xl font-semibold text-primary">
          Reach Our Madinah Office
        </h2>
      </div>

      <ul className="space-y-4 text-sm text-ink">
        {contact.phones.map((phone) => (
          <li key={phone.id} className="flex items-start gap-3">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-text" aria-hidden="true" />
            {phone.href ? (
              <a href={phone.href} className="font-medium hover:text-primary">
                {phone.display}
              </a>
            ) : (
              <span className="font-medium">{phone.display}</span>
            )}
          </li>
        ))}
        <li className="flex items-start gap-3">
          <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-text" aria-hidden="true" />
          <a
            href={siteConfig.contactEmailHref ?? `mailto:${siteConfig.contactEmail}`}
            className="font-medium hover:text-primary"
          >
            {siteConfig.contactEmail}
          </a>
        </li>
        <li className="flex items-start gap-3">
          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-text" aria-hidden="true" />
          <span>{siteConfig.officeHours}</span>
        </li>
        {office ? (
          <li className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-text" aria-hidden="true" />
            <div className="space-y-1.5">
              <p className="leading-relaxed">
                {office.address} · CR {siteConfig.commercialRegistrationNumber}
              </p>
              {office.mapUrl ? (
                <a
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-gold-text"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </li>
        ) : null}
      </ul>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-gold-soft pt-5">
        <SocialIconLinks items={contact.socials} tone="light" />

        {whatsappHref.startsWith("https://") ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-pill)] bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-hover"
          >
            <BrandIcon name="whatsapp" className="h-4 w-4 text-gold-bright" />
            <span>Message on WhatsApp</span>
          </a>
        ) : null}
      </div>
    </aside>
  );
}
