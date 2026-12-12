import type { Metadata } from "next";
import Link from "next/link";
import {
  contentDayPackages,
  contentDayProcess,
} from "@/content/contentDayPackages";
import ServiceCTA from "@/components/ServiceCTA";
import ServiceGallery from "@/components/ServiceGallery";
import ServiceHero from "@/components/ServiceHero";
import { serviceGalleries } from "@/content/serviceGalleries";
import { buildBreadcrumbSchema } from "@/lib/breadcrumbSchema";
import { buildLocalBusinessSchema } from "@/lib/localBusinessSchema";
import { ogCard } from "@/lib/ogImage";

const PATH = "/services/content-creation";
const title = "Content Creation Services | Bucks County & Philadelphia | OM Media";
const description =
  "On-location content creation for Bucks County and Philadelphia-area brands — photo and video built for how people actually scroll.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services/content-creation" },
  openGraph: {
    title,
    description,
    type: "website",
    images: ogCard("Content creation", "Reels, posts, Stories and carousels, shot to be posted."),
  },
};

const WHAT_WE_CREATE = [
  "Professional photography",
  "Short-form social video, Reels, and vertical content",
  "Talking-head and educational pieces",
  "Behind-the-scenes footage",
  "Project and portfolio photography",
  "Team and company culture content",
  "Customer testimonials",
  "Drone photography and video",
];

const CREATE_ONCE = [
  {
    label: "Social media",
    description:
      "Reels, posts, Stories, carousels, and behind-the-scenes updates.",
  },
  {
    label: "Your website",
    description: "Fresh photography, service imagery, portfolio projects, and brand video.",
  },
  {
    label: "Advertising",
    description: "Creative for Meta, Instagram, YouTube, and retargeting campaigns.",
  },
  {
    label: "Email marketing",
    description: "Project announcements, newsletters, case studies, and updates.",
  },
  {
    label: "Sales and outreach",
    description: "Presentations, proposals, recruiting materials, and client communication.",
  },
];

const localBusinessSchema = buildLocalBusinessSchema({
  path: PATH,
  serviceName: "Content Creation",
  description,
});

export default function ContentCreationPage() {
  return (
    <main className="min-h-screen bg-black pt-24 lg:pt-[120px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbSchema([
              { name: "Services", path: "/services" },
              { name: "Content Creation", path: PATH },
            ]),
          ),
        }}
      />

      <ServiceHero
        eyebrow="Content Creation"
        title="Content Creation That Gives Your Brand Something Worth Sharing"
        intro="Professional photo and video built for social, web, and advertising — one shoot, months of material."
      />

      <div className="px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-6xl gap-x-16 lg:grid-cols-12">
          <div className="max-w-[52ch] space-y-6 text-lg leading-relaxed text-neutral-300 lg:col-span-7 lg:col-start-6">
            <p>
              Your brand needs more than a few photos and an occasional video.
              It needs a steady stream of professional, intentional content that
              tells your story, showcases your work, and keeps your business
              visible.
            </p>
            <p>
              We create high-quality photo and video specifically designed for
              today&apos;s digital platforms, giving your team a library of
              assets that works across social media, websites, advertising, and
              email.
            </p>
            <p>
              Whether we&apos;re documenting a completed project, capturing your
              team behind the scenes, or building an entire month of social
              assets in a single shoot, every piece is created with a purpose.
            </p>
          </div>
        </div>
      </div>

      <ServiceGallery images={serviceGalleries["content-creation"]} />

      <div className="px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-6xl gap-x-16 lg:grid-cols-12">
          <h2 className="text-4xl font-bold tracking-[-0.02em] text-white lg:col-span-4 lg:text-5xl">
            More than just a content shoot
          </h2>
          <div className="mt-8 max-w-[52ch] space-y-6 text-lg leading-relaxed text-neutral-300 lg:col-span-7 lg:col-start-6 lg:mt-0">
            <p>
              We don&apos;t show up simply to take photos. Before every shoot we
              consider what you&apos;re trying to accomplish, who you&apos;re
              trying to reach, and how the content will be used.
            </p>
            <p>
              That lets us create a mix of polished brand imagery, short-form
              video, behind-the-scenes footage, educational pieces, and
              social-first creative that gives you significantly more mileage
              from every shoot. One shoot can become weeks or months of
              marketing material.
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-6xl gap-x-16 lg:grid-cols-12">
          <h2 className="text-4xl font-bold tracking-[-0.02em] text-white lg:col-span-4 lg:text-5xl">
            What we create
          </h2>
          <ul className="mt-8 grid grid-cols-1 gap-x-10 gap-y-4 text-lg text-neutral-300 sm:grid-cols-2 lg:col-span-7 lg:col-start-6 lg:mt-0">
            {WHAT_WE_CREATE.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-white">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-6xl gap-x-16 lg:grid-cols-12">
          <h2 className="text-4xl font-bold tracking-[-0.02em] text-white lg:col-span-4 lg:text-5xl">
            Built for your brand
          </h2>
          <div className="mt-8 max-w-[52ch] space-y-6 text-lg leading-relaxed text-neutral-300 lg:col-span-7 lg:col-start-6 lg:mt-0">
            <p>
              Good content should feel like your company, not like something
              copied from another brand&apos;s feed. We take time to understand
              your visual identity, voice, and clientele so what we produce is
              cohesive with the brand you&apos;re building.
            </p>
            <p>
              We specialize in industries where craftsmanship, design, and
              attention to detail are part of the product — luxury home
              builders, interior designers, real estate professionals,
              hospitality brands, architects, and restaurants. Our job is to
              translate what makes your company different into content people
              immediately understand.
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-6xl gap-x-16 lg:grid-cols-12">
          <h2 className="text-4xl font-bold tracking-[-0.02em] text-white lg:col-span-4 lg:text-5xl">
            Create once. Market everywhere.
          </h2>
          <dl className="mt-8 space-y-8 lg:col-span-7 lg:col-start-6 lg:mt-0">
            {CREATE_ONCE.map((item) => (
              <div key={item.label} className="border-t border-white/10 pt-6 first:border-t-0 first:pt-0">
                <dt className="font-semibold text-white">{item.label}</dt>
                <dd className="mt-2 text-lg leading-relaxed text-neutral-400">{item.description}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 max-w-[52ch] text-lg leading-relaxed text-neutral-300 lg:col-span-7 lg:col-start-6">
            Instead of wondering what to post next, you&apos;ll have an
            organized library of professional content ready to work for your
            business.
          </p>
        </div>
      </div>

      <div className="px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-6xl gap-x-16 lg:grid-cols-12">
          <h2 className="text-4xl font-bold tracking-[-0.02em] text-white lg:col-span-4 lg:text-5xl">
            You run the business. We&apos;ll help tell the story.
          </h2>
          <div className="mt-8 max-w-[52ch] space-y-6 text-lg leading-relaxed text-neutral-300 lg:col-span-7 lg:col-start-6 lg:mt-0">
            <p>
              Creating consistent content is one of the biggest challenges
              businesses face. You have projects to complete, clients to serve,
              and a company to run. Marketing gets pushed to the bottom of the
              list.
            </p>
            <p>
              OM Media gives your business a creative team you can rely on to
              consistently capture what you&apos;re doing and turn it into
              content that strengthens your brand.
            </p>
          </div>
          <Link
            href="/about"
            className="mt-6 inline-block text-sm font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors duration-300 hover:decoration-white lg:col-span-7 lg:col-start-6 lg:justify-self-start"
          >
            See how we work
          </Link>
        </div>
      </div>

      <div className="px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-6xl gap-x-16 lg:grid-cols-12">
          <p className="text-sm uppercase tracking-[0.2em] text-neutral-500 lg:col-span-4">
            Where We Work
          </p>
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-neutral-300 lg:col-span-7 lg:col-start-6 lg:mt-0">
            Headquartered in Doylestown, Pennsylvania, working throughout the
            East Coast, and traveling for projects worldwide.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
            Content Days
          </p>
          <h2 className="mt-5 max-w-3xl text-3xl font-bold tracking-[-0.02em] text-white lg:text-5xl">
            One shoot, months of content
          </h2>
          <p className="mt-8 max-w-[56ch] text-lg leading-relaxed text-neutral-400">
            A Content Day is one shoot that produces enough photo and video to
            post consistently for months instead of scrambling every week. You
            get the finished files and run your own channels with them.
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
            If you&apos;d rather we ran the channels too, that&apos;s{" "}
            <Link
              href="/services/social-media-management"
              className="text-white underline decoration-white/30 underline-offset-4 transition-colors duration-300 hover:decoration-white"
            >
              social media management
            </Link>
            .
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

      <ServiceCTA
        title="Have a content need in mind?"
        description="Tell us about your brand and what you're looking to create."
      />
    </main>
  );
}
