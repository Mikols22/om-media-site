import { createHmac, randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import { PROMO_PERCENTS, type PromoPercent } from "@/content/promo";

// Server-only: odds, draw tokens and code generation for the homepage promo.
// Never import this from a client component.

/**
 * Fixed weighted odds, decided server-side in /api/promo/draw. Weights are
 * relative (they needn't sum to 100). Every percent in PROMO_PERCENTS must
 * appear here.
 */
export const PROMO_ODDS: Record<PromoPercent, number> = {
  10: 60,
  15: 30,
  25: 10,
};

export function drawPercent(): PromoPercent {
  const total = PROMO_PERCENTS.reduce((sum, p) => sum + PROMO_ODDS[p], 0);
  let roll = randomInt(total);
  for (const percent of PROMO_PERCENTS) {
    roll -= PROMO_ODDS[percent];
    if (roll < 0) return percent;
  }
  return PROMO_PERCENTS[0];
}

// --- Draw tokens -----------------------------------------------------------
// The drawn percent is held in a signed, httpOnly cookie between the card
// flip and the claim, so the claim route reads the tier from the server's own
// signature, never from the request body. Re-opening the popup (or calling
// /api/promo/draw again) returns the same draw while the cookie lives.

export const DRAW_COOKIE = "om_promo_draw";
export const DRAW_TTL_SECONDS = 60 * 60 * 24 * 30;

export type Draw = { drawId: string; percent: PromoPercent; drawnAt: string };

const DEV_SECRET = "om-media-dev-only-promo-secret";

function secret(): string {
  const value = process.env.PROMO_TOKEN_SECRET;
  if (value) return value;
  if (process.env.NODE_ENV === "production") {
    throw new Error("PROMO_TOKEN_SECRET is not set.");
  }
  return DEV_SECRET;
}

function sign(body: string) {
  return createHmac("sha256", secret()).update(body).digest("base64url");
}

export function createDraw(): { draw: Draw; token: string } {
  const draw: Draw = {
    drawId: randomBytes(16).toString("base64url"),
    percent: drawPercent(),
    drawnAt: new Date().toISOString(),
  };
  const body = Buffer.from(JSON.stringify(draw)).toString("base64url");
  return { draw, token: `${body}.${sign(body)}` };
}

export function readDraw(token: string | undefined): Draw | null {
  if (!token) return null;
  const [body, signature] = token.split(".");
  if (!body || !signature) return null;

  const expected = Buffer.from(sign(body));
  const actual = Buffer.from(signature);
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) {
    return null;
  }

  try {
    const draw = JSON.parse(Buffer.from(body, "base64url").toString()) as Draw;
    const age = Date.now() - Date.parse(draw.drawnAt);
    if (!PROMO_PERCENTS.includes(draw.percent) || !(age < DRAW_TTL_SECONDS * 1000)) {
      return null;
    }
    return draw;
  } catch {
    return null;
  }
}

// --- Codes -----------------------------------------------------------------
// OM-<percent>-XXXX, no ambiguous characters (0/O, 1/I/L). The CRM generates
// the real, uniqueness-checked code; this is used only in SUBMISSIONS_MODE=
// local so the flow can be exercised without the CRM.

const CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

export function generatePromoCode(percent: PromoPercent): string {
  let suffix = "";
  for (let i = 0; i < 4; i++) suffix += CODE_ALPHABET[randomInt(CODE_ALPHABET.length)];
  return `OM-${percent}-${suffix}`;
}
