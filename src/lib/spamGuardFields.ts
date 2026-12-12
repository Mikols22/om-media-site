// Field names shared by the client form fields and the server-side guard.
// Kept in their own module so the browser bundle does not pull in the rate
// limiter and the rest of src/lib/spamGuard.ts, which is server-only.
export const HONEYPOT_FIELD = "companyWebsite";
export const RENDERED_AT_FIELD = "renderedAt";
