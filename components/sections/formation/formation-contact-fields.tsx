"use client";

import type { ContactFieldErrors } from "@/lib/contact-validation";

export interface ContactFieldValues {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  companyWebsite: string;
}

interface FormationContactFieldsProps {
  values: ContactFieldValues;
  errors: ContactFieldErrors;
  serviceOptions: readonly string[];
  onChange: <K extends keyof ContactFieldValues>(
    field: K,
    value: ContactFieldValues[K]
  ) => void;
}

const INPUT_CLASS =
  "mt-1.5 w-full rounded-[var(--radius-sm)] border border-border-strong/75 bg-card px-4 py-3 text-sm text-ink transition-colors placeholder:text-ink-muted focus:border-primary";
const LABEL_CLASS =
  "block text-xs font-semibold tracking-[0.12em] text-primary uppercase";

/** Accessible form input controls and hidden honeypot field for Contact Us. */
export function FormationContactFields({
  values,
  errors,
  serviceOptions,
  onChange,
}: FormationContactFieldsProps) {
  return (
    <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor="contact-name" className={LABEL_CLASS}>Full Name *</label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          value={values.name}
          onChange={(e) => onChange("name", e.target.value)}
          aria-invalid={Boolean(errors.name)}
          placeholder="Your full name"
          className={INPUT_CLASS}
        />
        {errors.name ? <p className="mt-1 text-xs text-gold-text">{errors.name}</p> : null}
      </div>

      <div>
        <label htmlFor="contact-phone" className={LABEL_CLASS}>Phone / WhatsApp *</label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          required
          dir="ltr"
          value={values.phone}
          onChange={(e) => onChange("phone", e.target.value)}
          aria-invalid={Boolean(errors.phone)}
          placeholder="+966 5X XXX XXXX"
          className={INPUT_CLASS}
        />
        {errors.phone ? <p className="mt-1 text-xs text-gold-text">{errors.phone}</p> : null}
      </div>

      <div>
        <label htmlFor="contact-email" className={LABEL_CLASS}>Email Address *</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          value={values.email}
          onChange={(e) => onChange("email", e.target.value)}
          aria-invalid={Boolean(errors.email)}
          placeholder="name@company.com"
          className={INPUT_CLASS}
        />
        {errors.email ? <p className="mt-1 text-xs text-gold-text">{errors.email}</p> : null}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="contact-service" className={LABEL_CLASS}>Service of Interest *</label>
        <select
          id="contact-service"
          name="service"
          value={values.service}
          onChange={(e) => onChange("service", e.target.value)}
          aria-invalid={Boolean(errors.service)}
          className={INPUT_CLASS}
        >
          {serviceOptions.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
        {errors.service ? <p className="mt-1 text-xs text-gold-text">{errors.service}</p> : null}
      </div>

      <div aria-hidden="true" className="hidden">
        <label htmlFor="contact-company-website">Company Website</label>
        <input
          id="contact-company-website"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.companyWebsite}
          onChange={(e) => onChange("companyWebsite", e.target.value)}
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="contact-message" className={LABEL_CLASS}>Message *</label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={values.message}
          onChange={(e) => onChange("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          placeholder="Share your target business activity, home country, and timeline goals."
          className={INPUT_CLASS}
        />
        {errors.message ? <p className="mt-1 text-xs text-gold-text">{errors.message}</p> : null}
      </div>
    </div>
  );
}
