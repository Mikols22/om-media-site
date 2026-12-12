import { NextResponse } from "next/server";
import { submitOrStoreLocally } from "@/lib/submissions";
import { checkSubmission, withoutGuardFields } from "@/lib/spamGuard";
import type { CreatorApplicationPayload } from "@/types/submissions";

export async function POST(request: Request) {
  let body: CreatorApplicationPayload;
  try {
    body = (await request.json()) as CreatorApplicationPayload;
  } catch (error) {
    console.error("Malformed submit-application request body:", error);
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const verdict = checkSubmission(body as unknown as Record<string, unknown>, request);
  if (verdict.spam) {
    console.warn(`Discarded application submission (${verdict.reason}).`);
    // Reported as success on purpose: a bot told which check it failed can
    // tune against it, and the submission is discarded either way.
    return NextResponse.json({ ok: true });
  }

  try {
    return await submitOrStoreLocally(
      "applications",
      "/api/creators/apply",
      withoutGuardFields(body as unknown as Record<string, unknown>),
      "Failed to submit application.",
    );
  } catch (error) {
    console.error("Unexpected error submitting application:", error);
    return NextResponse.json({ error: "Failed to submit application." }, { status: 500 });
  }
}
