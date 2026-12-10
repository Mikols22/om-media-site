# CRM spec: lead notification and assignment

For the CRM session. The marketing site already sends everything below — no
site changes are needed. What is missing is what the CRM does on receipt.

## The requirement

Every inquiry that reaches the CRM from om-media.com must:

1. **Create a lead** in the CRM.
2. **Assign it to Sam** (admin@oscarmikols.com), who fields all inquiries.
3. **Email Sam a notification** at admin@oscarmikols.com.

The CRM already sends mail through Resend for the promo-code flow (see
`crm-promo-claim-spec.md`), so this extends existing infrastructure rather
than adding a new integration.

## Why this lives in the CRM, not the site

The website holds no email capability at all — every form POSTs JSON to the
CRM and nothing else. Putting notification in the CRM means a lead arriving
from any other channel (phone, referral, a future landing page) gets the
same treatment, and there is one place to change the recipient when that
changes.

## The four endpoints that must do this

All are bearer-authenticated with `MARKETING_SITE_API_KEY`.

| Endpoint | Source | Site type |
|---|---|---|
| `POST /api/contact` | `/contact` form | `ClientInquiryPayload` |
| `POST /api/bookings` | `/book` flow | `RealEstateBookingPayload` or `InquiryBookingPayload` |
| `POST /api/creators/apply` | `/creators` form | `CreatorApplicationPayload` |
| `POST /api/promo/claim` | homepage promo | `PromoClaimPayload` |

Types are in the site's `src/types/submissions.ts`. Note that
`BookingSubmissionPayload` is a discriminated union on `serviceType`
(`"real-estate" | "inquiry" | "client-inquiry"`) — branch on that field.

`/api/promo/claim` already emails the *visitor* their code. It must also
notify Sam, and a promo claim is a lead like any other.

## What the notification email needs

Sam is triaging, not admiring formatting. The email should answer "who is
this, what do they want, how do I reach them" above the fold.

- **Subject:** source and name, e.g. `New inquiry — Jane Doe (Contact form)`
  or `New booking — 12 Oak St (Real estate)`
- **Body:** every field from the payload, labelled. Name, email, phone first.
- **Reply-To set to the lead's email address**, so Sam can reply directly
  from her inbox rather than copying the address out.
- A link straight to the lead record in the CRM.
- For `ClientInquiryPayload`, include `projectCategories`, `timeline`,
  `location`, and `budget` — those drive how she prioritises. Remember
  `budget` and `referralSource` are *omitted* when skipped, which is
  deliberately distinct from the user choosing "Not sure yet". Render a
  skipped field as "not asked" rather than blank.

## Requirements that matter

- **Never fail the request because email failed.** If Resend errors, still
  create and assign the lead, return success to the site, and log the email
  failure. A lost lead is far worse than a missed notification. Consider a
  retry queue.
- **Return the existing response shape.** The site expects `success: true`
  (and for promo, `code` / `expiresAt` / `percent`). Do not change it.
- **Idempotency.** A visitor double-submitting should not create two leads
  or send two emails. Promo claims already carry a unique `drawId`; for the
  other three, de-duplicate on email plus payload hash within a short window.
- **Record the source** on the lead so reporting can separate the four
  channels, and so we can tell what the site actually produces.

## Verification

Submit one of each of the four forms against production and confirm, for
each: the lead exists, it is assigned to Sam, she received the email, and
Reply-To is the lead's address. The live test was deferred to avoid sending
after-hours noise to Sam's inbox.

Also confirm the Vercel production environment has `SUBMISSIONS_MODE=crm`
and `CRM_API_BASE_URL=https://crm.om-media.com`. The local `.env.local` is
set to `local` with `localhost:3002`, which is correct for development but
means nothing locally proves production works.

## Security

`CRM_API_KEY` was pasted into a chat transcript and should be treated as
compromised. Rotate it in the CRM and update the Vercel environment
variable. Separately, the GitHub token sits in plaintext in the site repo's
`.git/config` remote URL and should be rotated.
