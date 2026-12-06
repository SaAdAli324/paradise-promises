"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Loader2 } from "lucide-react";
import {
  FormationContactFields,
  type ContactFieldValues,
} from "@/components/sections/formation/formation-contact-fields";
import {
  validateContactPayload,
  type ContactFieldErrors,
} from "@/lib/contact-validation";

interface FormationContactFormProps {
  heading: string;
  intro: string;
  serviceOptions: readonly string[];
}

/** Accessible client inquiry form with validation, honeypot, and error recovery states. */
export function FormationContactForm({
  heading,
  intro,
  serviceOptions,
}: FormationContactFormProps) {
  const router = useRouter();
  const [values, setValues] = useState<ContactFieldValues>({
    name: "",
    phone: "",
    email: "",
    service: serviceOptions[0] ?? "",
    message: "",
    companyWebsite: "",
  });
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleFieldChange<K extends keyof ContactFieldValues>(
    field: K,
    value: ContactFieldValues[K]
  ) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const sourcePage =
      typeof window !== "undefined" ? window.location.pathname : "/formation/contact";
    const check = validateContactPayload({ ...values, sourcePage });

    if (!check.valid) {
      setErrors(check.errors);
      setFormError("Please review the highlighted fields before submitting.");
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/formation/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, sourcePage }),
      });
      const result = (await response.json()) as {
        ok?: boolean;
        message?: string;
        errors?: ContactFieldErrors;
      };

      if (!response.ok || !result.ok) {
        if (result.errors) setErrors(result.errors);
        setFormError(
          result.message ?? "Unable to submit your inquiry right now. Please try WhatsApp."
        );
        setIsSubmitting(false);
        return;
      }

      router.push("/formation/thank-you");
    } catch {
      setFormError("Network error while sending inquiry. Please try WhatsApp or phone.");
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[var(--radius-sm)] border border-border-strong/60 border-t-[3px] border-t-gold bg-card p-7 text-start shadow-[var(--shadow-card)] sm:p-9"
    >
      <h2 className="font-serif text-2xl font-semibold text-primary sm:text-3xl">
        {heading}
      </h2>
      <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">{intro}</p>

      <div aria-live="polite" className="mt-4">
        {formError ? (
          <p className="rounded-[var(--radius-xs)] border border-border-gold-soft bg-status-dev-bg px-4 py-3 text-xs font-medium text-status-dev-text">
            {formError}
          </p>
        ) : null}
      </div>

      <FormationContactFields
        values={values}
        errors={errors}
        serviceOptions={serviceOptions}
        onChange={handleFieldChange}
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-[var(--radius-xs)] bg-primary px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-on-primary uppercase transition-colors hover:bg-primary-hover disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending inquiry</span>
          </>
        ) : (
          <>
            <span>Submit inquiry</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
