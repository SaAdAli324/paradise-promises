import { Mail, MapPin, Phone } from "lucide-react";
import { getDepartmentContact, siteConfig } from "@/config/site";
import type { DepartmentId } from "@/types/department";

interface DepartmentContactBoxProps {
  departmentId: DepartmentId;
}

export function DepartmentContactBox({
  departmentId,
}: DepartmentContactBoxProps) {
  const contact = getDepartmentContact(departmentId);
  const primaryOffice = siteConfig.offices[0];

  return (
    <div className="mt-6 rounded-[var(--radius-md)] border border-border-subtle bg-subtle p-4">
      <ul className="flex flex-col gap-2.5 text-xs text-ink-secondary sm:text-sm">
        {contact.phones.map((phone) => (
          <li key={phone.id} className="flex items-center gap-2.5">
            <Phone
              className="h-4 w-4 shrink-0 text-gold-text"
              aria-hidden="true"
            />
            {phone.href ? (
              <a
                href={phone.href}
                dir="ltr"
                className="font-medium text-primary transition-colors hover:text-gold-text"
              >
                {phone.display}
              </a>
            ) : (
              <span dir="ltr">{phone.display}</span>
            )}
          </li>
        ))}

        {siteConfig.contactEmailHref ? (
          <li className="flex items-center gap-2.5">
            <Mail
              className="h-4 w-4 shrink-0 text-gold-text"
              aria-hidden="true"
            />
            <a
              href={siteConfig.contactEmailHref}
              className="font-medium text-primary transition-colors hover:text-gold-text"
            >
              {siteConfig.contactEmail}
            </a>
          </li>
        ) : null}

        {primaryOffice ? (
          <li className="flex items-start gap-2.5">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0 text-gold-text"
              aria-hidden="true"
            />
            {primaryOffice.mapUrl ? (
              <a
                href={primaryOffice.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="leading-relaxed font-medium text-primary transition-colors hover:text-gold-text hover:underline"
              >
                {primaryOffice.address}
              </a>
            ) : (
              <span className="leading-relaxed">{primaryOffice.address}</span>
            )}
          </li>
        ) : null}
      </ul>
    </div>
  );
}
