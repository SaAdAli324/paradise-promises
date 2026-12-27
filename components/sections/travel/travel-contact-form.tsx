"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { validateContactPayload, type ContactFieldErrors } from "@/lib/contact-validation";

const SERVICE_OPTIONS = [
  "Airport Pick & Drop (JED / MED)",
  "Makkah ↔ Madinah Inter-City Transfer",
  "Round Trip Package A / B / C",
  "Haramain Rail Station Transfer",
  "Private Ziyarat Tour (Makkah / Madinah / Taif / Badr)",
  "Umrah Guide / Wheelchair Support",
  "B2B Agency / Group Fleet Quote",
] as const;

const INPUT_CLASS =
  "w-full rounded-[var(--radius-sm)] border border-border-strong bg-page/60 px-3.5 py-2.5 text-sm text-ink focus:border-primary focus:outline-none";

export function TravelContactForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState<string>(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [statusMessage, setStatusMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatusMessage("");

    const payload = {
      name,
      phone,
      email,
      service,
      message,
      companyWebsite,
      sourcePage: typeof window !== "undefined" ? window.location.pathname : "/travel/contact",
    };

    const check = validateContactPayload(payload);
    if (!check.valid) {
      setErrors(check.errors);
      setStatusMessage("Please review the highlighted fields below.");
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const response = await fetch("/api/travel/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { ok?: boolean; message?: string; errors?: ContactFieldErrors };
      if (!response.ok || !result.ok) {
        if (result.errors) setErrors(result.errors);
        setStatusMessage(result.message ?? "Unable to send your booking request right now.");
        return;
      }
      router.push("/travel/thank-you");
    } catch {
      setStatusMessage("Network error while sending request. Please message us on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-[var(--radius-md)] border border-border-gold-soft border-t-[3px] border-t-gold bg-card p-7 shadow-[var(--shadow-card)]">
      <div className="hidden" aria-hidden="true">
        <label>
          Company Website
          <input type="text" tabIndex={-1} autoComplete="off" value={companyWebsite} onChange={(e) => setCompanyWebsite(e.target.value)} />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block space-y-1.5 text-start">
          <span className="block text-xs font-semibold text-primary">Full Name *</span>
          <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className={INPUT_CLASS} />
          {errors.name ? <span className="block text-xs text-red-700">{errors.name}</span> : null}
        </label>

        <label className="block space-y-1.5 text-start">
          <span className="block text-xs font-semibold text-primary">WhatsApp / Phone *</span>
          <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} className={INPUT_CLASS} />
          {errors.phone ? <span className="block text-xs text-red-700">{errors.phone}</span> : null}
        </label>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block space-y-1.5 text-start">
          <span className="block text-xs font-semibold text-primary">Email Address *</span>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={INPUT_CLASS} />
          {errors.email ? <span className="block text-xs text-red-700">{errors.email}</span> : null}
        </label>

        <label className="block space-y-1.5 text-start">
          <span className="block text-xs font-semibold text-primary">Service / Route *</span>
          <select value={service} onChange={(e) => setService(e.target.value)} className={INPUT_CLASS}>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="block space-y-1.5 text-start">
        <span className="block text-xs font-semibold text-primary">Travel Dates, Pickup &amp; Group Size *</span>
        <textarea rows={4} required value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Share arrival airport/city, travel dates, passenger count, and suitcase count..." className={INPUT_CLASS} />
        {errors.message ? <span className="block text-xs text-red-700">{errors.message}</span> : null}
      </label>

      {statusMessage ? (
        <p role="status" aria-live="polite" className="text-sm font-medium text-primary">
          {statusMessage}
        </p>
      ) : null}

      <button type="submit" disabled={submitting} className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-pill)] bg-primary px-7 py-3 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-hover disabled:opacity-60">
        {submitting ? "Sending Inquiry..." : "Request Travel Quote"}
      </button>
    </form>
  );
}
