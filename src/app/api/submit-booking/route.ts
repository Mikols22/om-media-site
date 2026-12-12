import { NextResponse } from "next/server";
import { submitOrStoreLocally } from "@/lib/submissions";
import { checkSubmission, withoutGuardFields } from "@/lib/spamGuard";
import type { BookingSubmissionPayload } from "@/types/submissions";

export async function POST(request: Request) {
  let body: BookingSubmissionPayload;
  try {
    body = (await request.json()) as BookingSubmissionPayload;
  } catch (error) {
    console.error("Malformed submit-booking request body:", error);
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const verdict = checkSubmission(body as unknown as Record<string, unknown>, request);
  if (verdict.spam) {
    console.warn(`Discarded booking submission (${verdict.reason}).`);
    // Reported as success on purpose: a bot told which check it failed can
    // tune against it, and the submission is discarded either way.
    return NextResponse.json({ ok: true });
  }

  try {
    return await submitOrStoreLocally(
      "bookings",
      "/api/bookings",
      withoutGuardFields(body as unknown as Record<string, unknown>),
      "Failed to submit booking.",
    );
  } catch (error) {
    console.error("Unexpected error submitting booking:", error);
    return NextResponse.json({ error: "Failed to submit booking." }, { status: 500 });
  }
}
