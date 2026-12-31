import { NextResponse } from "next/server";
import { CREATOR_APPLICATIONS_OPEN } from "@/content/creatorApplications";
import { submitOrStoreLocally } from "@/lib/submissions";
import { checkSubmission, withoutGuardFields } from "@/lib/spamGuard";
import type { CreatorApplicationPayload } from "@/types/submissions";

/**
 * The CRM's /api/creators/apply keeps name, email, phone, portfolioLink,
 * availability and serviceAreas, and drops everything else. A role
 * application's answers live in fields it drops, so they are carried as
 * labelled serviceAreas entries, which the CRM prints whole into the lead note
 * and the staff email. Remove this once the CRM reads the fields itself.
 */
function carryRoleAnswers(body: CreatorApplicationPayload): CreatorApplicationPayload {
  if (!body.role) return body;
  const entries = [
    ["ROLE", body.role],
    ["WORK SAMPLES", body.workSamples],
    ["MESSAGE", body.experience],
  ].flatMap(([label, value]) =>
    typeof value === "string" && value.trim() ? [`\n${label}: ${value.trim()}`] : [],
  );
  const areas = Array.isArray(body.serviceAreas) ? body.serviceAreas : [];
  return { ...body, serviceAreas: [...areas, ...entries] };
}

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

  // Hiding the page does not stop scripts, or tabs left open on the old form,
  // from posting here directly.
  if (!CREATOR_APPLICATIONS_OPEN && !body.role) {
    return NextResponse.json(
      { error: "We're not taking creator applications right now." },
      { status: 403 },
    );
  }

  try {
    return await submitOrStoreLocally(
      "applications",
      "/api/creators/apply",
      withoutGuardFields(carryRoleAnswers(body) as unknown as Record<string, unknown>),
      "Failed to submit application.",
    );
  } catch (error) {
    console.error("Unexpected error submitting application:", error);
    return NextResponse.json({ error: "Failed to submit application." }, { status: 500 });
  }
}
