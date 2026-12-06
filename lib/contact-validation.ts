export interface ContactFormPayload {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  companyWebsite?: string;
  sourcePage?: string;
}

export type ContactFieldKey =
  | "name"
  | "phone"
  | "email"
  | "service"
  | "message";

export type ContactFieldErrors = Partial<Record<ContactFieldKey, string>>;

export interface ContactValidationResult {
  valid: boolean;
  data?: {
    name: string;
    phone: string;
    email: string;
    service: string;
    message: string;
    sourcePage: string;
  };
  errors: ContactFieldErrors;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_DIGIT_PATTERN = /\d/g;

function normalizeText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") {
    return "";
  }
  return value.trim().slice(0, maxLength);
}

/**
 * Shared client/server validation for Formation inquiry payloads.
 * TODO: Replace manual field checks with a zod schema once owner approves installing zod.
 */
export function validateContactPayload(
  rawInput: unknown
): ContactValidationResult {
  const input =
    typeof rawInput === "object" && rawInput !== null
      ? (rawInput as Record<string, unknown>)
      : {};

  const name = normalizeText(input.name, 120);
  const phone = normalizeText(input.phone, 40);
  const email = normalizeText(input.email, 160);
  const service = normalizeText(input.service, 160);
  const message = normalizeText(input.message, 2500);
  const sourcePage = normalizeText(input.sourcePage, 250) || "/formation/contact";

  const errors: ContactFieldErrors = {};

  if (name.length < 2) {
    errors.name = "Please enter your full name (at least 2 characters).";
  }

  const digitCount = phone.match(PHONE_DIGIT_PATTERN)?.length ?? 0;
  if (digitCount < 7) {
    errors.phone = "Please provide a valid phone or WhatsApp number.";
  }

  if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (service.length < 2) {
    errors.service = "Please select the service or license of interest.";
  }

  if (message.length < 10) {
    errors.message =
      "Please share a brief overview of your business inquiry (at least 10 characters).";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: { name, phone, email, service, message, sourcePage },
    errors,
  };
}
