// Spam defences for the three public forms.
//
// Three checks, deliberately chosen because none of them can reject a real
// person:
//
//   1. Honeypot — a field hidden from sight and from screen readers. A human
//      never fills it in; naive bots fill every input they find.
//   2. Elapsed time — the form records when it was rendered. A person takes
//      tens of seconds to complete these; a bot posts immediately.
//   3. Rate limit — a cap per IP per hour.
//
// What this deliberately does NOT do is judge the content. It would be easy to
// reject names that look random or addresses with suspicious dots, and that is
// exactly how a real applicant with an unusual name gets silently dropped. A
// bot that defeats all three of these looks identical to a person, and should
// be handled by a human reading the submission.
//
// Rejections are reported to the caller as success. Telling a bot which check
// it failed is free tuning information, and the submission is discarded either
// way.

import { HONEYPOT_FIELD, RENDERED_AT_FIELD } from "./spamGuardFields";
export { HONEYPOT_FIELD, RENDERED_AT_FIELD };

/** Below this, the submission was not typed by a person. */
const MIN_ELAPSED_MS = 3_000;
/** Above this, the page sat open for a day; treat the timestamp as unusable. */
const MAX_ELAPSED_MS = 24 * 60 * 60 * 1_000;

const MAX_PER_IP_PER_HOUR = 5;
const WINDOW_MS = 60 * 60 * 1_000;

type Spam = { spam: true; reason: string };
type Clean = { spam: false };

const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);

  // Opportunistic sweep so the map cannot grow without bound on a long-lived
  // serverless instance.
  if (hits.size > 5_000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > MAX_PER_IP_PER_HOUR;
}

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  // Vercel appends; the client is the first entry.
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

export function checkSubmission(
  body: Record<string, unknown>,
  request: Request,
): Spam | Clean {
  const honeypot = body[HONEYPOT_FIELD];
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return { spam: true, reason: "honeypot filled" };
  }

  const renderedAt = body[RENDERED_AT_FIELD];
  if (typeof renderedAt === "number" && Number.isFinite(renderedAt)) {
    const elapsed = Date.now() - renderedAt;
    // A negative elapsed time means a clock skew, not a bot — let it through.
    if (elapsed >= 0 && elapsed < MIN_ELAPSED_MS) {
      return { spam: true, reason: `submitted in ${elapsed}ms` };
    }
    if (elapsed > MAX_ELAPSED_MS) {
      return { spam: true, reason: "stale form timestamp" };
    }
  }

  const ip = clientIp(request);
  if (ip !== "unknown" && rateLimited(ip)) {
    return { spam: true, reason: `more than ${MAX_PER_IP_PER_HOUR} submissions in an hour` };
  }

  return { spam: false };
}

/** Strip the guard fields before the payload goes on to the CRM. */
export function withoutGuardFields<T extends Record<string, unknown>>(body: T): T {
  const { [HONEYPOT_FIELD]: _h, [RENDERED_AT_FIELD]: _r, ...rest } = body;
  return rest as T;
}
