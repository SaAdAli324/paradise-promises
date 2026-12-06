import { Clock, FileCheck2, Mail, MapPin, Phone } from "lucide-react";
import { getDepartmentContact, siteConfig } from "@/config/site";

interface FormationFooterContactProps {
  heading: string;
}

export function FormationFooterContact({
  heading,
}: FormationFooterContactProps) {
  const contact = getDepartmentContact("formation");

  return (
    <div className="lg:col-span-3">
      <h2 className="text-xs font-semibold tracking-[0.18em] text-gold-bright uppercase">
        {heading}
      </h2>
      <ul className="mt-4 flex flex-col gap-3.5 text-sm text-footer-muted">
        {contact.phones.map((phone) => (
          <li key={phone.id} className="flex items-start gap-2.5">
            <Phone
              className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright"
              aria-hidden="true"
            />
            {phone.href ? (
              <a
                href={phone.href}
                dir="ltr"
                className="transition-colors hover:text-footer-link-hover"
              >
                {phone.display}
              </a>
            ) : (
              <span dir="ltr" className="font-mono text-xs">
                {phone.display}
              </span>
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
              {office.mapUrl ? (
                <a
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs leading-relaxed transition-colors hover:text-footer-link-hover hover:underline"
                >
                  {office.address}
                </a>
              ) : (
                <span className="text-xs leading-relaxed">
                  {office.address}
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
            <span className="font-mono text-xs">{siteConfig.contactEmail}</span>
          )}
        </li>

        <li className="flex items-start gap-2.5">
          <Clock
            className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright"
            aria-hidden="true"
          />
          <span className="text-xs leading-relaxed">
            {siteConfig.officeHours}
          </span>
        </li>

        <li className="flex items-start gap-2.5">
          <FileCheck2
            className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright"
            aria-hidden="true"
          />
          <span className="text-xs leading-relaxed">
            CR No.{" "}
            <span dir="ltr" className="font-mono text-footer-text">
              {siteConfig.commercialRegistrationNumber}
            </span>
          </span>
        </li>
      </ul>
    </div>
  );
}
