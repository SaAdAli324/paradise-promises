import { NextResponse } from "next/server";
import { validateContactPayload } from "@/lib/contact-validation";
import { dispatchLeadNotifications } from "@/lib/lead-adapters";
import { checkRateLimit } from "@/lib/rate-limit";

function resolveClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const firstIp = forwarded.split(",")[0]?.trim();
    if (firstIp) {
      return firstIp;
    }
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

/** Handles Formation lead-capture submissions with rate limiting, honeypot, and server sanitization. */
export async function POST(request: Request) {
  const clientIp = resolveClientIp(request);
  if (!checkRateLimit(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Too many inquiries submitted in a short period. Please wait a few minutes or message us directly on WhatsApp.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid inquiry payload." },
      { status: 400 }
    );
  }

  if (
    typeof body === "object" &&
    body !== null &&
    "companyWebsite" in body &&
    typeof (body as { companyWebsite?: unknown }).companyWebsite === "string" &&
    (body as { companyWebsite: string }).companyWebsite.trim().length > 0
  ) {
    // Silently acknowledge automated honeypot fills without forwarding notifications.
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const validation = validateContactPayload(body);
  if (!validation.valid || !validation.data) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the highlighted fields and try again.",
        errors: validation.errors,
      },
      { status: 400 }
    );
  }

  try {
    const outcome = await dispatchLeadNotifications(validation.data);
    if (!outcome.deliveredEmail && !outcome.deliveredSheet) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Email delivery is not configured on the server yet. Please contact us directly on WhatsApp or phone.",
        },
        { status: 503 }
      );
    }
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message:
          "We could not forward your inquiry right now. Please try again or reach us directly on WhatsApp.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
