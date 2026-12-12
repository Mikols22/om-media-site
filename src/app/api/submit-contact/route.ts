import { NextResponse } from "next/server";
import { submitOrStoreLocally } from "@/lib/submissions";
import { checkSubmission, withoutGuardFields } from "@/lib/spamGuard";
import type { ClientInquiryPayload } from "@/types/submissions";

export async function POST(request: Request) {
  let body: ClientInquiryPayload;
  try {
    body = (await request.json()) as ClientInquiryPayload;
  } catch (error) {
    console.error("Malformed submit-contact request body:", error);
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const verdict = checkSubmission(body as unknown as Record<string, unknown>, request);
  if (verdict.spam) {
    console.warn(`Discarded contact inquiry submission (${verdict.reason}).`);
    // Reported as success on purpose: a bot told which check it failed can
    // tune against it, and the submission is discarded either way.
    return NextResponse.json({ ok: true });
  }

  try {
    return await submitOrStoreLocally(
      "contact-inquiries",
      "/api/contact",
      withoutGuardFields(body as unknown as Record<string, unknown>),
      "Failed to submit inquiry.",
    );
  } catch (error) {
    console.error("Unexpected error submitting contact inquiry:", error);
    return NextResponse.json({ error: "Failed to submit inquiry." }, { status: 500 });
  }
}
