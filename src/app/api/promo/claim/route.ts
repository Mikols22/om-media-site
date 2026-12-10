import { type NextRequest, NextResponse } from "next/server";
import { PROMO_EXPIRY_DAYS, PROMO_SOURCE, SMS_CONSENT_TEXT } from "@/content/promo";
import { DRAW_COOKIE, generatePromoCode, readDraw } from "@/lib/promo";
import { submitOrStoreLocally } from "@/lib/submissions";
import { validatePromoClaimFields } from "@/lib/validation";
import type { PromoClaimPayload } from "@/types/submissions";

type ClaimBody = {
  email?: unknown;
  phone?: unknown;
  smsConsent?: unknown;
  smsConsentText?: unknown;
};

export async function POST(request: NextRequest) {
  // The tier comes from the signed draw cookie, never the body.
  let draw;
  try {
    draw = readDraw(request.cookies.get(DRAW_COOKIE)?.value);
  } catch (error) {
    console.error("Promo claim failed reading draw:", error);
    return NextResponse.json({ error: "The offer isn't available right now." }, { status: 500 });
  }
  if (!draw) {
    return NextResponse.json(
      { error: "Your card has expired. Refresh the page and try again." },
      { status: 400 },
    );
  }

  let body: ClaimBody;
  try {
    body = (await request.json()) as ClaimBody;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (
    typeof body.email !== "string" ||
    (body.phone !== undefined && typeof body.phone !== "string") ||
    typeof body.smsConsent !== "boolean"
  ) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const email = body.email.trim().toLowerCase();
  const phone = (body.phone ?? "").trim();
  const smsConsent = body.smsConsent;

  const fieldError = validatePromoClaimFields({ email, phone, smsConsent });
  if (fieldError) return NextResponse.json({ error: fieldError }, { status: 400 });

  // Consent is only recorded against the exact wording this build renders —
  // a stale or tampered text is rejected rather than stored.
  if (smsConsent && body.smsConsentText !== SMS_CONSENT_TEXT) {
    return NextResponse.json(
      { error: "The consent text has changed. Refresh the page and try again." },
      { status: 400 },
    );
  }

  const payload: PromoClaimPayload = {
    source: PROMO_SOURCE,
    drawId: draw.drawId,
    drawnAt: draw.drawnAt,
    percent: draw.percent,
    email,
    ...(phone && { phone }),
    smsConsent,
    smsConsentAt: smsConsent ? new Date().toISOString() : null,
    smsConsentText: smsConsent ? SMS_CONSENT_TEXT : null,
  };

  // In CRM mode the CRM generates, stores and emails the code. Locally we
  // fake those fields so the UI can be exercised (no email is sent).
  const expiresAt = new Date(Date.now() + PROMO_EXPIRY_DAYS * 86_400_000).toISOString();

  try {
    return await submitOrStoreLocally(
      "promo-claims",
      "/api/promo/claim",
      payload,
      "Failed to claim offer.",
      { code: generatePromoCode(draw.percent), percent: draw.percent, expiresAt, emailSent: false },
    );
  } catch (error) {
    console.error("Unexpected error claiming promo:", error);
    return NextResponse.json({ error: "Failed to claim offer." }, { status: 500 });
  }
}
