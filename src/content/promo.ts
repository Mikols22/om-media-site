// Client-safe constants for the homepage "pick a card" promo (PromoPopup).
// The odds live server-side in src/lib/promo.ts — nothing here decides an
// outcome. The CRM-side contract is docs/crm-promo-claim-spec.md; keep both
// in sync with this file.

export const PROMO_PERCENTS = [10, 15, 25] as const;
export type PromoPercent = (typeof PROMO_PERCENTS)[number];

export const PROMO_SOURCE = "homepage-promo";
export const PROMO_EXPIRY_DAYS = 30;

// Shown verbatim next to the SMS checkbox, and sent with the claim so the
// exact wording the visitor agreed to is stored with their consent. The claim
// route rejects any other text. Changing this changes what's recorded for
// future consents — don't edit casually.
export const SMS_CONSENT_TEXT =
  "By checking this box, I agree to receive recurring automated marketing text messages from OM Media at the phone number provided. Consent is not a condition of purchase. Msg & data rates may apply. Msg frequency varies. Reply STOP to opt out or HELP for help. See our Privacy Policy and Terms.";

export const PROMO_FINE_PRINT =
  "One per client. New clients only. Cannot be combined with other offers. Expires 30 days after it's issued.";
