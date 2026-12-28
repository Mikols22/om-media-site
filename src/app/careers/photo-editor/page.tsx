import type { Metadata } from "next";
import RoleApplicationForm from "@/components/RoleApplicationForm";
import { RoleList, RoleSection } from "@/components/RoleSections";
import { ogPhoto } from "@/lib/ogImage";
import { getAssetUrl } from "@/lib/assets";

// The copy is Oscar's posting as he wrote it, minus his per-image rates. No
// figures here: this repo is public, and the rule in src/content/openRoles.ts
// applies to this role too.
//
// No JobPosting markup yet: Google requires a remote posting to name the
// countries applicants can be in, and the posting does not say. Add it (see
// the Meta Ads page) once that is decided, rather than guessing "USA".

const PATH = "/careers/photo-editor";
const TITLE = "Senior Interior & Architectural Photo Editor";
const TERMS = "Remote, Part-Time, Ongoing";
const SUMMARY =
  "OM Media is hiring a remote, part-time photo editor for flambient interior and architectural work. Magazine-level finish, ongoing year-round.";

export const metadata: Metadata = {
  title: `${TITLE} | OM Media`,
  description: SUMMARY,
  alternates: { canonical: PATH },
  openGraph: {
    title: `We're hiring: ${TITLE}`,
    description: SUMMARY,
    type: "website",
    images: ogPhoto(
      getAssetUrl(
        "Galleries/projects/coastal-interior-avalon/main/01-photo-01.jpg",
        "/images/outside-interiors-1.jpg",
      ),
      "An interior photographed by OM Media",
    ),
  },
};

const mustDo = [
  "Manual flambient blending: ambient base with flash layers, hand-masked. Not an HDR merge, not a one-click action.",
  "Window pulls that hold detail outside while keeping the interior natural",
  "Vertical and perspective correction, lens distortion correction",
  "Color cast removal across mixed lighting (tungsten, LED, daylight through glass)",
  "Clean-up: cords, outlets, switch plates, reflections, the photographer in mirrors and glass",
  "Fire in fireplaces, TV screen replacement, lawn and sky work on exteriors",
  "Consistency across a full set, so 30 images read as one shoot",
  "Expert Photoshop: layer masks, luminosity masks, your own actions. Lightroom or Capture One for the front end.",
];

const logistics = [
  "Ongoing work, year-round, with seasonal peaks",
  "48-hour standard turnaround from delivery of raw files",
  "Files move through our own upload system (no Dropbox or Drive)",
  "You supply your own computer, monitor, and calibrated display",
];

const payTerms = [
  "Competitive pay",
  "Paid bi-weekly with direct deposit",
  "Rate reviewed after 90 days based on quality and consistency",
];

const applySteps = [
  "Start your message with the word FLAMBIENT so we know you read this posting.",
  "Send a portfolio of interior or architectural work. Include at least two before/after sets — the ambient base frame, a flash frame, and your final.",
  "Answer this in 2-3 sentences: when the exterior is completely blown out in your ambient frame, how do you approach the window pull?",
  "Tell us your realistic daily capacity in finished images, and your time zone.",
];

const body = "leading-relaxed text-white/70";

export default function PhotoEditorPage() {
  return (
    <main className="bg-black">
      <div className="mx-auto max-w-3xl px-6 py-28 lg:px-12 lg:py-36">
        <p className="text-[11px] uppercase tracking-[0.28em] text-white/40">
          Open role
        </p>
        <h1 className="mt-6 font-display text-4xl leading-[1.03] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
          {TITLE}
        </h1>
        <p className="mt-5 text-sm uppercase tracking-[0.18em] text-white/45">
          Flambient / Editorial · {TERMS}
        </p>
        <a
          href="#apply"
          className="mt-10 inline-block bg-white px-10 py-4 text-[11px] uppercase tracking-[0.16em] text-black transition-colors hover:bg-neutral-200"
        >
          Apply for this role
        </a>

        <div className="mt-16 space-y-12">
          <RoleSection title="About OM Media">
            <div className="space-y-5 text-lg font-light leading-relaxed text-white/75">
              <p>
                OM Media is a luxury commercial media production company based in
                Bucks County, Pennsylvania. We photograph custom homes,
                interiors, hospitality spaces, and multi-family communities for
                builders, architects, interior designers, and real estate
                brands.
              </p>
              <p>
                Our work has been published in Interior Design Magazine, The
                Wall Street Journal, The New York Times, Dwell, and Philadelphia
                Magazine.
              </p>
              <p>
                We&apos;re looking for an experienced editor to take over our
                interior and architectural post-production on an ongoing basis.
              </p>
            </div>
          </RoleSection>

          <RoleSection title="The work">
            <div className={`space-y-5 ${body}`}>
              <p>
                You&apos;ll receive bracketed interior sets — ambient base
                frames plus flash frames — and deliver finished images that
                match our house look. Typical shoot is 25-40 images. You&apos;ll
                work with our QC manager, who reviews every set before it
                reaches the client.
              </p>
              <p className="text-white">
                This is not basic real estate editing. We want images that could
                run in a design magazine.
              </p>
            </div>
          </RoleSection>

          <RoleSection title="What you must be able to do">
            <RoleList items={mustDo} />
          </RoleSection>

          <RoleSection title="Our look">
            <div className={`space-y-5 ${body}`}>
              <p>
                Bright and airy. Clean, calm, uncluttered, architecture-forward.
                True-to-life color with accurate whites and real materials.
              </p>
              <p>
                No oversaturation. No HDR halos. No heavy-handed sky
                replacements. Less is more — we edit to reveal the space, not to
                decorate it.
              </p>
            </div>
          </RoleSection>

          <RoleSection title="Volume, turnaround & tools">
            <RoleList items={logistics} />
          </RoleSection>

          <RoleSection title="Pay">
            <RoleList items={payTerms} />
          </RoleSection>

          <div id="apply" className="scroll-mt-28">
            <RoleSection title="How to apply">
              <ol className="space-y-5">
                {applySteps.map((step, index) => (
                  <li key={step} className="flex gap-5 text-white/70">
                    <span aria-hidden className="w-5 shrink-0 font-display text-white">
                      {index + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
              <p className="mb-14 mt-8 border-l border-white/40 pl-5 leading-relaxed text-white">
                Shortlisted applicants will receive a PAID test edit of 3-5 real
                bracket sets before any offer is made.
              </p>
              {/* The form deliberately does not repeat the FLAMBIENT
                  instruction: it only screens for people who read the posting
                  if the form does not give it away. */}
              <RoleApplicationForm
                role={TITLE}
                copy={{
                  portfolioLabel: "Portfolio link",
                  samplesLabel: "Before/after sets",
                  samplesHint:
                    "Links to at least two sets, each with the ambient base frame, a flash frame and your final. Make sure they open without a login.",
                  experienceLabel: "Your message",
                  experienceHint:
                    "Include your answer to the window pull question.",
                  availabilityLabel: "Daily capacity and time zone",
                  availabilityHint:
                    "Finished images per day you can realistically deliver, and where you are working from.",
                  availabilityRequired: true,
                }}
              />
            </RoleSection>
          </div>
        </div>
      </div>
    </main>
  );
}
