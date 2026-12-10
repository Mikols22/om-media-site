# CRM spec: `POST /api/promo/claim` (homepage promo)

This is for the CRM session. The marketing site (om-media-site) is already built against this contract.

## What the feature is

The marketing site homepage shows first-time visitors a "pick a card" popup. The visitor picks one of three face-down cards, and it flips to reveal 10%, 15% or 25% off a photo shoot. The visitor then enters their email address and can optionally add a phone number and give SMS consent. Their claim is sent here.

**The site decides the percent, not the CRM.** The site's own server picks it using fixed weighted odds and pins it in an HMAC-signed httpOnly cookie. The claim route reads the percent from that cookie, never from the browser. The CRM should trust `percent` because the request is bearer-authenticated server-to-server. Each draw has a unique `drawId`.

**The CRM's job:** validate the claim, enforce the eligibility rules, generate and store a unique promo code with a 30-day expiry, email the code to the visitor via Resend, and return the code to the site so it can show it on screen.

## Request

```
POST /api/promo/claim
Authorization: Bearer <MARKETING_SITE_API_KEY>
Content-Type: application/json
```

Use the same bearer auth as the existing `/api/bookings`, `/api/creators/apply` and `/api/contact` endpoints. The site sends its `CRM_API_KEY`, which is the CRM's `MARKETING_SITE_API_KEY`. Missing or wrong key → `401`.

### Body

```json
{
  "source": "homepage-promo",
  "drawId": "f3Jq1x8sQ0mVb2kZ9yP4aw",
  "drawnAt": "2026-11-07T15:04:05.123Z",
  "percent": 25,
  "email": "jane@example.com",
  "phone": "(215) 555-0134",
  "smsConsent": true,
  "smsConsentAt": "2026-11-07T15:05:41.900Z",
  "smsConsentText": "By checking this box, I agree to receive recurring automated marketing text messages from OM Media at the phone number provided. Consent is not a condition of purchase. Msg & data rates may apply. Msg frequency varies. Reply STOP to opt out or HELP for help. See our Privacy Policy and Terms."
}
```

The site's TypeScript type for this body is `PromoClaimPayload` in `src/types/submissions.ts`.

## Validation (must match the site exactly)

The site applies these rules client-side and again in its own API route, using `validatePromoClaimFields` in `src/lib/validation.ts`. The CRM must hard-reject anything that breaks them with `400 { "error": "<message>" }`. Use the messages below where one is given, since the site shows `error` to the visitor verbatim.

| Field | Rule | Error message |
|---|---|---|
| `source` | Must be exactly `"homepage-promo"`. | `Invalid request body.` |
| `drawId` | A string matching `^[A-Za-z0-9_-]{16,64}$`. | `Invalid request body.` |
| `drawnAt` | An ISO 8601 timestamp. | `Invalid request body.` |
| `percent` | One of `10`, `15`, `25` (a number). | `Invalid request body.` |
| `email` | A string, already trimmed and lowercased by the site. Required (non-empty). | `Email is required.` |
| | Length ≤ 254 and matches `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` (the shared `EMAIL_REGEX`). | `Enter a valid email address.` |
| `phone` | Optional. The key is **omitted** when the visitor leaves it blank. It is never sent as `""`. | |
| | When present, it is trimmed and every character matches `/^[0-9+().\-\s]+$/`. After stripping non-digits it must have 10–15 digits. | `Enter a valid phone number.` |
| `smsConsent` | A boolean (`true` or `false`, never omitted). The checkbox starts unchecked and is separate from the claim itself. | `Invalid request body.` |
| | If `true`, `phone` is required. | `Add a phone number to receive texts.` |
| `smsConsentAt` | If `smsConsent` is `true`, an ISO 8601 timestamp. If `false`, `null`. The site's server sets it when it receives the claim, not the browser. | `Invalid request body.` |
| `smsConsentText` | If `smsConsent` is `true`, a non-empty string. If `false`, `null`. | `Invalid request body.` |

Store `phone` as received. Normalizing to E.164 for sending SMS is up to the CRM, but keep the raw value.

**Consent text:** the site only sends the exact wording it rendered next to the checkbox (`SMS_CONSENT_TEXT` in `src/content/promo.ts`). Its route rejects any other text. The CRM should **store the string exactly as received** and not compare it to a copy of its own, because the wording may be revised on the site and the stored text needs to record what that visitor actually saw.

## Eligibility rules

The fine print shown under the form reads: "One per client. New clients only. Cannot be combined with other offers. Expires 30 days after it's issued."

Enforce these after validation. Each returns `409 { "error": "<message>" }`:

1. **One claim per draw.** If `drawId` has already been claimed, return `This offer has already been claimed.` This stops a single winning draw from being claimed under several emails.
2. **One per client.** If this email (compared case-insensitively) already has a homepage-promo code, return `You've already claimed this offer.`
   - Recommended: when the existing code is still unexpired, resend it by email and include that in the message, e.g. `You've already claimed this offer — we've re-sent your code.` Do **not** return the existing code in the response body. Anyone can type someone else's email address, so returning it would let them read that person's code.
3. **New clients only.** If the email already belongs to an existing client, meaning any booking or paid project (the CRM decides what counts), return `This offer is for new clients only.`

Existing leads who aren't clients yet, such as people who filled in a contact form, **are** eligible. The site already hides the popup from visitors who submitted a form in that browser, but that is only a localStorage flag.

"Cannot be combined" is enforced when the code is redeemed, not at claim time. Store it as a flag on the code record, for example `combinable: false`.

## Generating the promo code

- Format: `OM-<percent>-XXXX`, for example `OM-25-K7QM`.
- `XXXX` is 4 characters, each chosen with a cryptographically secure random generator from `ABCDEFGHJKMNPQRSTUVWXYZ23456789`. That alphabet leaves out 0, O, 1, I and L.
- Put a unique index on the code. On a collision, regenerate and retry up to about 5 times before returning 500.
- `issuedAt` is the current time. `expiresAt` is `issuedAt` plus 30 days, as an ISO 8601 string in UTC.
- Initial status is `issued`. Later statuses are `redeemed` and `expired`, as the CRM needs.

The site has a local-only copy of this generator (`generatePromoCode` in `src/lib/promo.ts`), used only when `SUBMISSIONS_MODE=local`. In production, the CRM is the only thing that issues codes.

## Persisting the lead and sending the email

- Reuse `persistLeadWithEmail` with `source = "homepage-promo"`, so the lead is created or updated and the confirmation email goes out through the existing Resend setup.
- Store, linked to the lead:
  - the promo code record: code, percent, `drawId`, `drawnAt`, `issuedAt`, `expiresAt`, status, and `combinable: false`;
  - the SMS consent record: `smsConsent`, `smsConsentAt`, `smsConsentText`, and the phone number it applies to. Keep this record even when `smsConsent` is `false`, so there is proof no consent was given. Never set SMS consent to true from any other field.
- **Confirmation email**, sent via Resend to `email`:
  - The subject should be along the lines of: `Your 25% off code from OM Media`.
  - The body should include:
    - the code, displayed prominently;
    - the discount ("25% off your first photo shoot");
    - the expiry date in a readable format, e.g. "Expires December 7, 2026";
    - the fine print: one per client, new clients only, cannot be combined with other offers, expires 30 days after issue;
    - a link to book at `https://om-media.com/book`.
  - Plain HTML is fine. Match the existing transactional emails.
- If the email send fails, **still return success with the code**. The visitor sees the code on screen. Set `emailSent: false` in the response and log or queue a retry. The site then tells the visitor to copy the code or take a screenshot instead of saying "we emailed it".
- Make the operation atomic in this order: checks, then create the code and records, then send the email. A failed email must not roll back the code.

## Responses

**Success → `200`:**

```json
{
  "success": true,
  "code": "OM-25-K7QM",
  "percent": 25,
  "expiresAt": "2026-12-07T15:05:42.000Z",
  "emailSent": true
}
```

All five fields are required. The site's success screen depends on `code` and `expiresAt`, and it passes this body through to the browser unchanged.

**Errors:**

| Status | When | Body |
|---|---|---|
| 400 | Validation failure | `{ "error": "<message from the table above>" }` |
| 401 | Missing or invalid bearer token | `{ "error": "Unauthorized" }` |
| 409 | Eligibility rule hit | `{ "error": "<message from the eligibility rules above>" }` |
| 500 | Unexpected error | `{ "error": "Failed to claim offer." }` |

The site forwards both the status and `error` to the visitor.

## Odds (for reference; the site owns these)

These are the `PROMO_ODDS` weights in the site's `src/lib/promo.ts`: 10% → 60, 15% → 30, 25% → 10. The CRM doesn't use them. They're listed here so reporting can sanity-check the distribution.
