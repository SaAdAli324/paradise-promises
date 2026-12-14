import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { BrandIcon } from "@/components/ui/brand-icon";
import { SocialIconLinks } from "@/components/ui/social-icon-links";
import {
  buildWhatsAppHref,
  getDepartmentContact,
  siteConfig,
} from "@/config/site";

interface FormationContactDetailsProps {
  workingHoursLabel: string;
  workingHoursValue: string;
}

/** Direct phone, WhatsApp, email, hours, Madinah office directions, and social links. */
export function FormationContactDetails({
  workingHoursLabel,
  workingHoursValue,
}: FormationContactDetailsProps) {
  const contact = getDepartmentContact("formation");
  const whatsappHref = buildWhatsAppHref(
    "Hello Paradise Promises, I would like to schedule a consultation.",
    "formation"
  );

  return (
    <div className="space-y-6 text-start">
      <div className="rounded-[var(--radius-sm)] border border-border-strong/60 bg-page p-7 shadow-[var(--shadow-card)] sm:p-8">
        <p className="text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase">
          Direct Channels
        </p>
        <h2 className="mt-2 font-serif text-2xl font-semibold text-primary">
          Reach our advisory desk
        </h2>

        <ul className="mt-6 space-y-5">
          {contact.phones.map((phone) => (
            <li key={phone.id} className="flex items-start gap-3.5">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-text" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-primary uppercase tracking-[0.12em]">
                  {phone.label}
                </p>
                {phone.href ? (
                  <a href={phone.href} dir="ltr" className="mt-1 inline-block text-sm font-medium text-ink hover:text-gold-text">
                    {phone.display}
                  </a>
                ) : (
                  <p className="mt-1 text-sm text-ink-secondary">{phone.display}</p>
                )}
              </div>
            </li>
          ))}

          {whatsappHref.startsWith("https://") ? (
            <li className="flex items-start gap-3.5">
              <BrandIcon name="whatsapp" className="mt-0.5 h-5 w-5 shrink-0 text-gold-text" />
              <div>
                <p className="text-xs font-semibold text-primary uppercase tracking-[0.12em]">
                  WhatsApp Direct
                </p>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-gold-text"
                >
                  <span>Chat with Paradise Formations</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </li>
          ) : null}

          <li className="flex items-start gap-3.5">
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-text" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold text-primary uppercase tracking-[0.12em]">
                Email
              </p>
              {siteConfig.contactEmailHref ? (
                <a href={siteConfig.contactEmailHref} className="mt-1 inline-block text-sm font-medium text-ink hover:text-gold-text">
                  {siteConfig.contactEmail}
                </a>
              ) : (
                <p className="mt-1 text-sm text-ink-secondary">{siteConfig.contactEmail}</p>
              )}
            </div>
          </li>

          <li className="flex items-start gap-3.5">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-text" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold text-primary uppercase tracking-[0.12em]">
                {workingHoursLabel}
              </p>
              <p className="mt-1 text-sm text-ink-secondary">{workingHoursValue}</p>
            </div>
          </li>
        </ul>

        <div className="mt-7 border-t border-border-subtle pt-5">
          <p className="mb-3 text-[11px] font-semibold tracking-[0.18em] text-gold-text uppercase">
            Social Profiles
          </p>
          <SocialIconLinks items={contact.socials} tone="light" />
        </div>
      </div>

      {siteConfig.offices.map((office) => (
        <div
          key={office.id}
          className="rounded-[var(--radius-sm)] border border-border-strong/60 border-t-[3px] border-t-gold bg-card p-7 shadow-[var(--shadow-card)] sm:p-8"
        >
          <div className="flex items-start gap-3.5">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-text" aria-hidden="true" />
            <div>
              <h3 className="font-serif text-xl font-semibold text-primary">
                {office.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {office.address}
              </p>
              {office.mapUrl ? (
                <a
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 border-b-2 border-primary pb-1 text-xs font-semibold tracking-[0.14em] text-primary uppercase transition-colors hover:border-gold-text hover:text-gold-text"
                >
                  <span>Directions on Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
