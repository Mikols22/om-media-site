import type { Metadata } from "next";
import Link from "next/link";
import ReelGrid from "@/components/ReelGrid";
import ServiceCTA from "@/components/ServiceCTA";
import ServiceFaq from "@/components/ServiceFaq";
import ServiceGallery from "@/components/ServiceGallery";
import ServiceHero from "@/components/ServiceHero";
import { reels } from "@/content/reels";
import {
  everyPackageIncludes,
  socialAddOns,
  socialPackages,
} from "@/content/socialPackages";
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
      "The standard agreement is six months, which is about the point where social media starts compounding — three months is not long enough to judge it. On a twelve-month agreement we waive the onboarding and ads setup fees, include a client testimonial video, and lock your rate for the year. After the first term it continues month to month with 30 days' notice.",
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
            In Every Package
          </p>
          <h2 className="mt-5 max-w-3xl text-3xl font-bold tracking-[-0.02em] text-white lg:text-5xl">
            A full in-house team, not a freelancer
          </h2>
          <p className="mt-8 max-w-[56ch] text-lg leading-relaxed text-neutral-400">
            You tell us what you want. We handle the rest.
          </p>
          <div className="mt-14 grid gap-x-12 gap-y-10 lg:grid-cols-2">
            {everyPackageIncludes.map((item) => (
              <div key={item.title} className="border-t border-white/10 pt-6">
                <h3 className="text-lg font-semibold tracking-[-0.01em] text-white">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-neutral-400">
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
            Packages
          </p>
          <h2 className="mt-5 max-w-3xl text-3xl font-bold tracking-[-0.02em] text-white lg:text-5xl">
            One content day becomes a month of marketing
          </h2>
          <p className="mt-8 max-w-[58ch] text-lg leading-relaxed text-neutral-400">
            Four monthly packages. Each one is scoped to your business — the
            figures below are where they start.
          </p>

          <div className="mt-16 grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
            {socialPackages.map((tier) => (
              <div
                key={tier.name}
                className={`flex flex-col border p-8 ${
                  tier.featured
                    ? "border-white/40 bg-white/[0.04]"
                    : "border-white/15"
                }`}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-2xl font-bold tracking-[-0.01em] text-white">
                    {tier.name}
                  </h3>
                  {tier.featured && (
                    <span className="shrink-0 border border-white/30 px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] text-neutral-300">
                      Most popular
                    </span>
                  )}
                </div>
                <p className="mt-5 text-3xl font-bold tracking-[-0.02em] text-white">
                  {tier.monthly}
                  <span className="ml-1.5 text-sm font-normal text-neutral-500">
                    /mo
                  </span>
                </p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-neutral-500">
                  {tier.setup}
                </p>
                <p className="mt-6 text-base leading-relaxed text-neutral-400">
                  {tier.positioning}
                </p>
                <ul className="mt-8 space-y-3 border-t border-white/10 pt-8">
                  {tier.includes.map((line) => (
                    <li
                      key={line}
                      className="text-[15px] leading-relaxed text-neutral-300"
                    >
                      {line}
                    </li>
                  ))}
                </ul>
                <p className="mt-8 border-t border-white/10 pt-6 text-sm leading-relaxed text-neutral-500">
                  {tier.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
            Add-ons
          </p>
          <h2 className="mt-5 text-3xl font-bold tracking-[-0.02em] text-white lg:text-4xl">
            Add any of these to any package, in any month
          </h2>
          <dl className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {socialAddOns.map((addOn) => (
              <div
                key={addOn.item}
                className="grid gap-x-10 gap-y-2 py-6 lg:grid-cols-12"
              >
                <dt className="text-lg font-medium text-white lg:col-span-4">
                  {addOn.item}
                </dt>
                <dd className="text-[11px] uppercase tracking-[0.14em] text-neutral-400 lg:col-span-2">
                  {addOn.price}
                </dd>
                <dd className="max-w-[56ch] text-base leading-relaxed text-neutral-400 lg:col-span-6">
                  {addOn.covers}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-10 lg:grid-cols-12">
          <h2 className="text-3xl font-bold tracking-[-0.02em] text-white lg:col-span-4 lg:text-4xl">
            Ad spend and terms
          </h2>
          <div className="max-w-[56ch] space-y-6 text-lg leading-relaxed text-neutral-400 lg:col-span-7 lg:col-start-6">
            <p>
              Ad spend is paid directly to Meta from your own payment method,
              separate from our fees. We never mark it up. We recommend at
              least $1,000 to $1,500 a month, depending on your average job
              value and market.
            </p>
            <p>
              The standard agreement runs six months, with onboarding and setup
              fees due at signing. On a twelve-month agreement we waive both
              setup fees, include a client testimonial video, and lock your
              monthly rate for the year.
            </p>
            <p>
              After the first term, packages continue month to month with 30
              days&apos; notice. You can move up a package at any time; moving
              down takes effect at renewal. You own all accounts, ad accounts
              and published content.
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <p className="max-w-[56ch] border-t border-white/10 pt-8 text-base leading-relaxed text-neutral-500">
              Just want the content, and you&apos;ll handle the posting
              yourself? That&apos;s a Content Day —{" "}
              <Link
                href="/services/content-creation"
                className="text-white underline decoration-white/30 underline-offset-4 transition-colors duration-300 hover:decoration-white"
              >
                see the packages
              </Link>
              .
            </p>
          </div>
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
        note="Packages start at $2,500 a month on a six-month agreement."
      />
    </main>
  );
}
