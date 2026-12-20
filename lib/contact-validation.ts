import { z } from "zod";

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

const PHONE_DIGIT_PATTERN = /\d/g;

const contactPayloadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name must be 120 characters or fewer."),
  phone: z
    .string()
    .trim()
    .max(40, "Phone number must be 40 characters or fewer.")
    .refine(
      (value) => (value.match(PHONE_DIGIT_PATTERN)?.length ?? 0) >= 7,
      "Please provide a valid phone or WhatsApp number."
    ),
  email: z
    .string()
    .trim()
    .max(160, "Email address must be 160 characters or fewer.")
    .email("Please enter a valid email address."),
  service: z
    .string()
    .trim()
    .min(2, "Please select the service or license of interest.")
    .max(160, "Service selection must be 160 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(
      10,
      "Please share a brief overview of your business inquiry (at least 10 characters)."
    )
    .max(2500, "Message must be 2,500 characters or fewer."),
  sourcePage: z
    .string()
    .trim()
    .max(250)
    .optional()
    .transform((value) => (value && value.length > 0 ? value : "/formation/contact")),
});

/** Shared client/server Zod validation for Formation inquiry payloads. */
export function validateContactPayload(
  rawInput: unknown
): ContactValidationResult {
  const input =
    typeof rawInput === "object" && rawInput !== null ? rawInput : {};
  const parsed = contactPayloadSchema.safeParse(input);

  if (!parsed.success) {
    const errors: ContactFieldErrors = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (
        field === "name" ||
        field === "phone" ||
        field === "email" ||
        field === "service" ||
        field === "message"
      ) {
        if (!errors[field]) {
          errors[field] = issue.message;
        }
      }
    }
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: parsed.data,
    errors: {},
  };
}
