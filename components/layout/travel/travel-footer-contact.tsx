import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { BrandIcon } from "@/components/ui/brand-icon";
import {
  buildWhatsAppHref,
  getDepartmentContact,
  siteConfig,
} from "@/config/site";

export function TravelFooterContact() {
  const contact = getDepartmentContact("travel");
  const primaryOffice = siteConfig.offices[0];
  const whatsappHref = buildWhatsAppHref(
    "Assalam-o-Alaikum Paradise Promises Travels & Tours, I would like to book private transport in Saudi Arabia.",
    "travel"
  );

  return (
    <div>
      <h3 className="text-xs font-semibold tracking-[0.2em] text-gold-bright uppercase">
        Saudi Travel Desk
      </h3>

      <ul className="mt-5 space-y-3.5 text-sm text-footer-muted">
        {contact.phones.map((phone) => (
          <li key={phone.id} className="flex items-start gap-2.5">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright" aria-hidden="true" />
            <div>
              <span className="block text-[11px] text-footer-muted">
                {phone.label}
              </span>
              <a
                href={phone.href ?? "/travel/contact"}
                dir="ltr"
                className="font-mono text-xs text-footer-text transition-colors hover:text-footer-link-hover"
              >
                {phone.display}
              </a>
            </div>
          </li>
        ))}

        {whatsappHref.startsWith("https://") ? (
          <li className="flex items-start gap-2.5">
            <BrandIcon name="whatsapp" className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright" />
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-gold-bright transition-colors hover:text-on-primary"
            >
              <span>Book via WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </li>
        ) : null}

        <li className="flex items-start gap-2.5">
          <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright" aria-hidden="true" />
          <a
            href={siteConfig.contactEmailHref ?? "/travel/contact"}
            className="font-mono text-xs text-footer-text transition-colors hover:text-footer-link-hover"
          >
            {siteConfig.contactEmail}
          </a>
        </li>

        {primaryOffice ? (
          <li className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright" aria-hidden="true" />
            <div className="text-xs leading-relaxed">
              <p className="text-footer-muted">{primaryOffice.address}</p>
              {primaryOffice.mapUrl ? (
                <a
                  href={primaryOffice.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1 font-semibold text-gold-bright hover:text-on-primary"
                >
                  <span>View on Google Maps</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </li>
        ) : null}
      </ul>

      <p className="mt-5 border-t border-footer-border pt-4 text-[11px] text-footer-muted">
        Commercial Registration (CR):{" "}
        <span dir="ltr" className="font-mono text-footer-text">
          {siteConfig.commercialRegistrationNumber}
        </span>
      </p>
    </div>
  );
}
