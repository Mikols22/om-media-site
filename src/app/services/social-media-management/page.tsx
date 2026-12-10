import type { Metadata } from "next";
import ReelGrid from "@/components/ReelGrid";
import ServiceCTA from "@/components/ServiceCTA";
import ServiceFaq from "@/components/ServiceFaq";
import ServiceGallery from "@/components/ServiceGallery";
import ServiceHero from "@/components/ServiceHero";
import {
  contentDayPackages,
  contentDayProcess,
} from "@/content/contentDayPackages";
import { reels } from "@/content/reels";
import { serviceGalleries } from "@/content/serviceGalleries";
import { buildFaqSchema, type FaqItem } from "@/lib/faqSchema";
import { buildBreadcrumbSchema } from "@/lib/breadcrumbSchema";
import { buildLocalBusinessSchema } from "@/lib/localBusinessSchema";
import { buildVideoListSchema } from "@/lib/videoSchema";

const PATH = "/services/social-media-management";
const title =
  "Social Media Management in Doylestown, PA | Bucks County & Philadelphia | OM Media";
const description =
  "Social media management for Doylestown, Bucks County, and Philadelphia businesses — content calendars, posting, and community engagement from OM Media.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PATH },
  openGraph: {
    title,
    description,
    type: "website",
  },
};

const reelSchema = buildVideoListSchema({
  videos: reels.map((reel) => ({
    id: reel.id,
    title: reel.title,
    categories: ["Reels", "Social Media"],
  })),
  path: PATH,
  listName: "OM Media Social Reels",
});

const faqItems: FaqItem[] = [
  {
    question: "Who comes up with the ideas for videos and reels?",
    answer:
      "We do. Every account starts with a strategy intake where we learn your brand, your goals, and what your audience responds to. From there our team builds a monthly content calendar and develops the concepts for each shoot. You're welcome to bring ideas, but you're not expected to — that's what you're hiring us for.",
  },
  {
    question: "Do you write scripts and concepts?",
    answer:
      "Yes. Concepting, scripting, and shot planning are all part of the service. We arrive at each shoot with a plan for what we're capturing and why, so the day is efficient and you're not standing around while we figure it out.",
  },
  {
    question: "How long does a content shoot take on site?",
    answer:
      "Most shoots run two to four hours depending on the package and location. We work efficiently and around your schedule — the goal is to capture a full month of content in a single visit so you're not giving up time every week.",
  },
  {
    question: "How much do additional content shoots cost?",
    answer:
      "Additional shoots range from $500 to $1,500 depending on scope — whether you need photos, video, or both, and how much we're capturing. Most clients find their package covers what they need, but if you're launching a project or opening a new location, we can add a shoot for that month.",
  },
  {
    question: "Do we get to see content before it's posted?",
    answer:
      "Yes. Everything runs through your content calendar, and you'll get an approval link before anything publishes. You can approve the full month at once or go post by post — whichever fits how involved you want to be.",
  },
  {
    question: "Which platforms do you manage?",
    answer:
      "Instagram and Facebook as standard, since that is where most of our clients' audiences are. We also deliver vertical cuts formatted for TikTok and YouTube Shorts, and we handle LinkedIn for B2B accounts on request.",
  },
  {
    question: "How quickly do we get the content after a shoot?",
    answer:
      "Photos are delivered within 5 business days and reels within 10, in social-ready formats. Each reel includes one round of revisions.",
  },
  {
    question: "Do we own the content you produce?",
    answer:
      "You get full rights to use everything we produce across your marketing — social, website, email, ads, and print. We keep the right to use the work in our own portfolio unless we agree otherwise.",
  },
  {
    question: "Is there a contract length?",
    answer:
      "Management runs on a monthly retainer with a 12-month minimum. Social media compounds slowly — three months is not long enough to judge it, and we would rather not take the engagement than set you up to be disappointed.",
  },
  {
    question: "What if we already have a photographer?",
    answer:
      "That is fine. We can manage the accounts and build the calendar around content you supply, though the results tend to be stronger when the shooting and the strategy are planned together.",
  },
];

const localBusinessSchema = buildLocalBusinessSchema({
  path: PATH,
  serviceName: "Social Media Management",
  description,
});
const faqSchema = buildFaqSchema(faqItems);

export default function SocialMediaManagementPage() {
  return (
    <main className="min-h-screen bg-black pt-20 lg:pt-[100px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reelSchema) }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbSchema([
              { name: "Services", path: "/services" },
              { name: "Social Media Management", path: PATH },
            ]),
          ),
        }}
      />

      <ServiceHero
        eyebrow="Social Media Management"
        title="Social Media Management in Bucks County"
        intro="Consistent, professional content for builders, realtors, and local businesses who want their brand to look as good online as their work does in person."
      />

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="max-w-2xl space-y-6 text-neutral-400">
          <p>
            Running a business doesn&apos;t leave time to run an Instagram
            account. Most local businesses know they should be posting
            consistently — they just don&apos;t have the hours, the equipment,
            or the appetite to figure out what actually works.
          </p>
          <p>
            OM Media handles it end to end. We come to you, shoot the content,
            edit it, build the calendar, and post it. You approve, we publish.
            No stock photos, no recycled templates, no scrambling for
            something to put up on Thursday.
          </p>
          <p>
            We&apos;ve been producing content for builders, realtors,
            architects, and hospitality brands across Bucks County and the
            Philadelphia region since 2017, with work featured in Dwell and
            The New York Times.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
            What Management Covers
          </p>
          <h2 className="mt-5 max-w-3xl text-3xl font-bold tracking-[-0.02em] text-white lg:text-5xl">
            You approve. We handle the rest.
          </h2>
          <div className="mt-14 grid gap-x-12 gap-y-10 lg:grid-cols-3">
            {[
              {
                title: "Account audit and setup",
                detail:
                  "We audit your existing Facebook and Instagram accounts, get access, and fix the groundwork — bio, highlights, link structure, and anything working against you.",
              },
              {
                title: "A dedicated account manager",
                detail:
                  "One person owns your account and knows your business. You are not filing tickets into a queue or re-explaining your brand every month.",
              },
              {
                title: "Monthly content calendar",
                detail:
                  "Every post is planned and loaded into a scheduling calendar ahead of the month, so you can see what is going out and when before it does.",
              },
              {
                title: "Captions in your voice",
                detail:
                  "Written to sound like your business rather than a marketing agency. You approve the month in one pass instead of post by post.",
              },
              {
                title: "Posting and engagement",
                detail:
                  "We publish on schedule and handle comments and DMs so new inquiries do not sit unanswered for three days.",
              },
              {
                title: "Reporting",
                detail:
                  "What performed, what did not, and what we are changing next month. Reach and engagement, not vanity screenshots.",
              },
            ].map((item) => (
              <div key={item.title}>
                <h3 className="text-lg font-semibold tracking-[-0.01em] text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-neutral-400">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ServiceGallery images={serviceGalleries["social-media-management"]} />

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
            Why It Works
          </p>
          <h2 className="mt-5 max-w-3xl text-3xl font-bold tracking-[-0.02em] text-white lg:text-5xl">
            We shoot first
          </h2>
          <div className="mt-8 max-w-[56ch] space-y-6 text-lg leading-relaxed text-neutral-400">
            <p>
              Most social media management is scheduling. Someone takes what
              you already have and spreads it across the week.
            </p>
            <p>
              We shoot first. Every package starts with a content shoot at your
              site, your project, or your listing — real footage of your actual
              work. That&apos;s the difference between a feed that looks like a
              business and a feed that looks like a template.
            </p>
            <p>These are reels we produced for clients. Tap one to play it.</p>
          </div>

          <div className="mt-14">
            <ReelGrid reels={reels} />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
            Content Days
          </p>
          <h2 className="mt-5 max-w-3xl text-3xl font-bold tracking-[-0.02em] text-white lg:text-5xl">
            Where the content comes from
          </h2>
          <p className="mt-8 max-w-[56ch] text-lg leading-relaxed text-neutral-400">
            Management runs on a library, and the library comes from a Content
            Day. One shoot produces enough photo and video to post consistently
            for months instead of scrambling every week.
          </p>

          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {contentDayPackages.map((tier) => (
              <div
                key={tier.name}
                className={`flex flex-col border p-8 ${
                  tier.featured
                    ? "border-white/40 bg-white/[0.04]"
                    : "border-white/15"
                }`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-2xl font-bold tracking-[-0.01em] text-white">
                    {tier.name}
                  </h3>
                  {tier.featured && (
                    <span className="border border-white/30 px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] text-neutral-300">
                      Most chosen
                    </span>
                  )}
                </div>
                <p className="mt-4 text-base leading-relaxed text-neutral-400">
                  {tier.summary}
                </p>
                <ul className="mt-8 space-y-3 border-t border-white/10 pt-8">
                  {tier.deliverables.map((item) => (
                    <li
                      key={item}
                      className="text-[15px] leading-relaxed text-neutral-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-[56ch] text-base leading-relaxed text-neutral-500">
            Every package is quoted against your location and the scope of the
            shoot. Tell us which tier looks closest and we will send pricing.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
            How a Content Day Runs
          </p>
          <h2 className="mt-5 max-w-3xl text-3xl font-bold tracking-[-0.02em] text-white lg:text-5xl">
            Nothing improvised on the day
          </h2>

          <ol className="mt-14 divide-y divide-white/10 border-y border-white/10">
            {contentDayProcess.map((phase, index) => (
              <li
                key={phase.title}
                className="grid gap-x-10 gap-y-3 py-7 lg:grid-cols-12"
              >
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-600 lg:col-span-1">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg font-semibold tracking-[-0.01em] text-white lg:col-span-3">
                  {phase.title}
                </h3>
                <p className="max-w-[60ch] text-base leading-relaxed text-neutral-400 lg:col-span-8">
                  {phase.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
          Service Area
        </p>
        <p className="mt-4 max-w-2xl text-neutral-400">
          Headquartered in Doylestown, PA, serving Bucks County, Philadelphia,
          Montgomery County, and the surrounding region.
        </p>
      </div>

      <ServiceFaq items={faqItems} />

      <ServiceCTA
        title="Ready to grow your presence?"
        description="Tell us about your business and we'll put together a plan for your accounts."
        note="Packages start at a monthly retainer with a 12-month minimum."
      />
    </main>
  );
}
