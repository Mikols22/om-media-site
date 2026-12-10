// Basic email format check — not exhaustive RFC 5322 validation, just enough
// to catch obviously malformed addresses client-side before they reach the
// CRM, which hard-rejects them with a 400.
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const EMAIL_MAX_LENGTH = 254;
export const PHONE_ALLOWED_CHARS = /^[0-9+().\-\s]+$/;
export const PHONE_MIN_DIGITS = 10;
export const PHONE_MAX_DIGITS = 15;

/**
 * Promo claim fields the visitor fills in. Shared by PromoPopup (client) and
 * /api/promo/claim (server); docs/crm-promo-claim-spec.md restates the same
 * rules for the CRM — change all three together. Returns the first error
 * message, or null if valid. Expects already-trimmed strings.
 */
export function validatePromoClaimFields({
  email,
  phone,
  smsConsent,
}: {
  email: string;
  phone: string;
  smsConsent: boolean;
}): string | null {
  if (!email) return "Email is required.";
  if (email.length > EMAIL_MAX_LENGTH || !EMAIL_REGEX.test(email)) {
    return "Enter a valid email address.";
  }

  if (phone) {
    const digits = phone.replace(/\D/g, "").length;
    if (
      !PHONE_ALLOWED_CHARS.test(phone) ||
      digits < PHONE_MIN_DIGITS ||
      digits > PHONE_MAX_DIGITS
    ) {
      return "Enter a valid phone number.";
    }
  }

  if (smsConsent && !phone) return "Add a phone number to receive texts.";
  return null;
}
