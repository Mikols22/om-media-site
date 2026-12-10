import { type NextRequest, NextResponse } from "next/server";
import { DRAW_COOKIE, DRAW_TTL_SECONDS, createDraw, readDraw } from "@/lib/promo";

// Decides the promo outcome. The card the visitor picks is cosmetic — the
// percent comes from PROMO_ODDS here, and is pinned in a signed cookie so
// repeat calls return the same draw instead of a re-roll.
export async function POST(request: NextRequest) {
  try {
    const existing = readDraw(request.cookies.get(DRAW_COOKIE)?.value);
    if (existing) return NextResponse.json({ percent: existing.percent });

    const { draw, token } = createDraw();
    const response = NextResponse.json({ percent: draw.percent });
    response.cookies.set(DRAW_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/api/promo",
      maxAge: DRAW_TTL_SECONDS,
    });
    return response;
  } catch (error) {
    console.error("Promo draw failed:", error);
    return NextResponse.json({ error: "The offer isn't available right now." }, { status: 500 });
  }
}
