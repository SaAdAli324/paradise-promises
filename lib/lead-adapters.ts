import nodemailer from "nodemailer";
import { siteConfig } from "@/config/site";
import { escapeHtml, neutralizeSpreadsheetCell } from "@/lib/sanitize";

export interface ValidatedLeadData {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  sourcePage: string;
}

export interface LeadDispatchOutcome {
  deliveredEmail: boolean;
  deliveredSheet: boolean;
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function buildPlainTextBody(lead: ValidatedLeadData): string {
  return [
    "New Paradise Formations Inquiry",
    "",
    `Name: ${lead.name}`,
    `Phone / WhatsApp: ${lead.phone}`,
    `Email: ${lead.email}`,
    `Service of Interest: ${lead.service}`,
    `Source Page: ${lead.sourcePage}`,
    "",
    "Message:",
    lead.message,
  ].join("\n");
}

function buildHtmlNotificationBody(lead: ValidatedLeadData): string {
  return [
    "<h2>New Paradise Formations Inquiry</h2>",
    `<p><strong>Name:</strong> ${escapeHtml(lead.name)}</p>`,
    `<p><strong>Phone / WhatsApp:</strong> ${escapeHtml(lead.phone)}</p>`,
    `<p><strong>Email:</strong> ${escapeHtml(lead.email)}</p>`,
    `<p><strong>Service of Interest:</strong> ${escapeHtml(lead.service)}</p>`,
    `<p><strong>Source Page:</strong> ${escapeHtml(lead.sourcePage)}</p>`,
    `<p><strong>Message:</strong><br/>${escapeHtml(lead.message).replace(/\n/g, "<br/>")}</p>`,
  ].join("\n");
}

async function sendGoogleSheetWebhook(lead: ValidatedLeadData): Promise<boolean> {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhookUrl || !webhookUrl.startsWith("https://")) {
    return false;
  }

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      submittedAt: new Date().toISOString(),
      name: neutralizeSpreadsheetCell(lead.name),
      phone: neutralizeSpreadsheetCell(lead.phone),
      email: neutralizeSpreadsheetCell(lead.email),
      service: neutralizeSpreadsheetCell(lead.service),
      message: neutralizeSpreadsheetCell(lead.message),
      sourcePage: neutralizeSpreadsheetCell(lead.sourcePage),
    }),
  });

  if (!response.ok) {
    throw new Error(`Google Sheet webhook failed with status ${response.status}`);
  }

  return true;
}

async function sendEmailNotification(lead: ValidatedLeadData): Promise<boolean> {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return false;
  }

  const parsedPort = Number(process.env.SMTP_PORT ?? "465");
  const port = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 465;
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === "true"
      : port === 465;
  const recipient = process.env.LEAD_TO_EMAIL?.trim() || siteConfig.contactEmail;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  const subject = stripHeaderBreaks(
    `New Formation Inquiry: ${lead.service} — ${lead.name}`
  );

  await transporter.sendMail({
    from: `"${siteConfig.brandName} Website" <${user}>`,
    to: recipient,
    replyTo: stripHeaderBreaks(lead.email),
    subject,
    text: buildPlainTextBody(lead),
    html: buildHtmlNotificationBody(lead),
  });

  return true;
}

/** Dispatches sanitized inquiry notifications via Hostinger SMTP and optional Google Sheet webhook. */
export async function dispatchLeadNotifications(
  lead: ValidatedLeadData
): Promise<LeadDispatchOutcome> {
  const [deliveredEmail, deliveredSheet] = await Promise.all([
    sendEmailNotification(lead),
    sendGoogleSheetWebhook(lead),
  ]);

  return { deliveredEmail, deliveredSheet };
}
