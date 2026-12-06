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
  const emailWebhookUrl = process.env.LEAD_EMAIL_WEBHOOK_URL;
  if (!emailWebhookUrl || !emailWebhookUrl.startsWith("https://")) {
    // TODO: Wire production mail webhook / SMTP credentials via .env.local once owner supplies target inbox.
    return false;
  }

  const response = await fetch(emailWebhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      subject: `New Formation Inquiry: ${lead.service} — ${lead.name}`,
      replyTo: lead.email,
      html: buildHtmlNotificationBody(lead),
      sourcePage: lead.sourcePage,
    }),
  });

  if (!response.ok) {
    throw new Error(`Email webhook failed with status ${response.status}`);
  }

  return true;
}

/** Dispatches sanitized inquiry notifications to configured team email and Google Sheet webhooks. */
export async function dispatchLeadNotifications(
  lead: ValidatedLeadData
): Promise<LeadDispatchOutcome> {
  const [deliveredEmail, deliveredSheet] = await Promise.all([
    sendEmailNotification(lead),
    sendGoogleSheetWebhook(lead),
  ]);

  return { deliveredEmail, deliveredSheet };
}
