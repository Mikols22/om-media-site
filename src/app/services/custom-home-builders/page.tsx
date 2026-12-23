import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BlogVideo from "@/components/BlogVideo";
import ImageMosaic from "@/components/ImageMosaic";
import ServiceCTA from "@/components/ServiceCTA";
import ServiceVideoHero from "@/components/ServiceVideoHero";
import { customBuilderMosaic } from "@/content/customBuilderGallery";
import { projectImage } from "@/content/mosaic";
import { getProject } from "@/content/projects";
import type { Project } from "@/content/projects/types";
import { buildBreadcrumbSchema } from "@/lib/breadcrumbSchema";
import { buildFaqSchema } from "@/lib/faqSchema";
import { buildLocalBusinessSchema } from "@/lib/localBusinessSchema";
import { buildServiceSchema } from "@/lib/serviceSchema";
import { ogCard } from "@/lib/ogImage";
import { buildVideoSchema } from "@/lib/videoSchema";

const PATH = "/services/custom-home-builders";

const title =
  "Custom Home Builder Photography & Video | OM Media";
// Search snippet: kept under ~160 characters so Google shows it whole.
const description =
  "Photography, drone and film for luxury custom home builders — Zaveta, Fairhaven, Worthington & Shagen and McLaughlin. Bucks County, the Main Line and the Shore.";
// Fuller summary for structured data, where length isn't truncated.
const summary =
  "Photography, drone and film for luxury custom home builders — finished estates, twilight and aerials, interiors and craftsmanship details, construction progress, testimonial films and social media. For Zaveta Custom Homes, Fairhaven Custom Homes, Worthington & Shagen, McLaughlin Construction and more across Bucks County, Philadelphia and the Jersey Shore.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PATH },
  openGraph: {
    title,
    description,
    type: "website",
    images: ogCard(
      "Custom home builders",
      "Finished homes, the craft and the build — photographed and filmed.",
    ),
  },
};

/**
 * The offer page for luxury custom home builders — the companion to
 * /services/developers, which covers production builders and large-scale
 * developers. Every builder named here has published work on the site. No
 * prices or turnaround promises — quoted after a discovery call.
 */

/**
 * Hero film: none yet — the hero shows the still alone until Oscar supplies
 * a custom-build film. To add one, cut a muted B-roll loop into
 * public/media/custom-builders-hero.mp4 (see the golf, hospitality and
 * developers heroes) and set HERO_VIDEO to its path.
 */
const HERO_VIDEO: string | null = null;
const HERO_POSTER = projectImage("french-chateau-nazareth-zaveta", "01-estate-aerial.jpg");

const SEGMENTS: {
  heading: string;
  body: string;
  projects: string[];
}[] = [
  {
    heading: "Zaveta Custom Homes",
    body: "A French château in Nazareth, a stone manor in Doylestown and new builds in Princeton, Yardley and Washington Crossing — photographed from the framed shell to the finished estate, with Zaveta's social media run by OM Media since 2024.",
    projects: ["french-chateau-nazareth-zaveta", "stone-manor-doylestown-zaveta", "new-build-washington-crossing"],
  },
  {
    heading: "Fairhaven Custom Homes",
    body: "New farmhouses in Princeton, Ottsville and Perkasie — white board-and-batten exteriors, open living spaces and the kitchens buyers ask about first.",
    projects: ["a-white-farmhouse-princeton", "modern-farmhouse-ottsville", "new-farmhouse-perkasie-fairhaven"],
  },
  {
    heading: "Worthington & Shagen",
    body: "A bold black modern farmhouse in Hatfield, a kitchen at Apple Hill and a lower level and pantry in New Hope — the millwork and finishes shot as closely as the house.",
    projects: ["black-farmhouse-hatfield", "kitchen-furlong-apple-hill", "lower-level-new-hope-worthington"],
  },
  {
    heading: "Shore builders",
    body: "Bayfront and beach houses from Stone Harbor to Ocean City and Margate for McLaughlin Construction, D.L. Miner and Leeds Builders — pools on the bay, decks on the dunes and the builds behind them.",
    projects: ["bayfront-house-stone-harbor-mclaughlin", "lakeside-house-ocean-view", "shore-house-margate"],
  },
  {
    heading: "Renovation & outdoor-living builders",
    body: "Houses, pavilions, pools and gardens for Gemmi Construction, and porches, pool pavilions and outdoor rooms for Woodsmith Construction across Bucks County.",
    projects: ["pavilion-pool-and-house-new-hope-gemmi", "house-and-gardens-ottsville-gemmi", "pool-pavilion-chalfont-woodsmith"],
  },
];

const CAPABILITIES = [
  "Finished-home photography — exteriors, interiors and twilight",
  "Drone aerials of the house, the grounds and the setting",
  "Craftsmanship and detail photography — millwork, stone, finishes",
  "Construction progress, from site work and framing to completion",
  "Walkthrough films and homeowner testimonial videos",
  "Team and leadership portraits",
  "Photography for awards entries, publications and your portfolio",
  "Ongoing social media management and content days",
];

const PROCESS = [
  {
    label: "Discovery call",
    description:
      "We talk through the house, the story of the build and where the work will live — your website, Houzz, awards entries, print and social. That's where we price it.",
  },
  {
    label: "Planning",
    description:
      "We schedule around landscaping, staging and the homeowners, and plan the twilight and aerials for the evenings that will deliver them — or the progress visits if we're documenting the build.",
  },
  {
    label: "Production",
    description:
      "Stills, drone and film in the same visit wherever we can, with the time to light the rooms and get the details right.",
  },
  {
    label: "Delivery",
    description:
      "Edited galleries and cut films sized for web, print and social, ready for your marketing — or handed straight to our social team if we run your accounts.",
  },
];

const FAQS = [
  {
    question: "Do you photograph homes while they're being built?",
    answer:
      "Yes. We document custom builds from site work and framing through to the finished home — on the ground and from the air — so you have the whole story of the build for your marketing and your clients.",
  },
  {
    question: "Has your work been published?",
    answer:
      "Yes. Our photography of clients' homes and projects has been published in Architectural Digest, Dwell, The New York Times and Bucks County Magazine.",
  },
  {
    question: "Can you film homeowner testimonials and walkthroughs?",
    answer:
      "Yes. We film walkthroughs of the finished home and homeowners talking about their build, alongside the stills — like our work for Lakeside Custom Homes below.",
  },
  {
    question: "Can OM Media run our social media as well?",
    answer:
      "Yes. We run social media for custom builders month to month — content days on your job sites, posting and strategy — including Zaveta Custom Homes since 2024.",
  },
  {
    question: "Where do you work?",
    answer:
      "We're based in Doylestown, Pennsylvania, and work across Bucks, Montgomery and Chester counties, Philadelphia's Main Line, central New Jersey and the Jersey Shore — and travel for builders further afield.",
  },
  {
    question: "How much does custom home photography cost?",
    answer:
      "Every home is quoted to the job — the size of the house, whether drone, twilight and film are included, and how many visits it takes. Book a discovery call and we'll put a proposal together.",
  },
];

const FILMS = [
  {
    youTubeId: "E_bpmg51j4A",
    title: "Luxury lower level remodel — wine room, music room and more",
    label: "Lakeside Custom Homes — a luxury lower level, Doylestown",
  },
  {
    youTubeId: "1DIrcJxS430",
    title: "Homeowners share their lower level remodel experience",
    label: "Lakeside Custom Homes — homeowner testimonial",
  },
];

const AREAS_SERVED = [
  "Bucks County",
  "Philadelphia",
  "Pennsylvania",
  "New Jersey",
  "Delaware",
] as const;

const localBusinessSchema = buildLocalBusinessSchema({
  path: PATH,
  serviceName: "Luxury Custom Home Builder Photography & Video",
  description: summary,
  areaServed: AREAS_SERVED,
});

const serviceSchema = buildServiceSchema({
  path: PATH,
  name: "Luxury Custom Home Builder Photography & Video",
  serviceType: "Custom home builder photography and video",
  description: summary,
  areaServed: AREAS_SERVED,
  audience: "Luxury custom home builders",
});

function ProjectCard({ project }: { project: Project }) {
  const cover = project.images[0];
  return (
    <Link href={`/work/${project.slug}`} className="group block">
      {cover && (
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-neutral-900">
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
      )}
      <h4 className="mt-3 text-sm text-white">{project.title}</h4>
      <p className="mt-1 text-xs text-neutral-500">{project.locality}</p>
    </Link>
  );
}

export default function CustomHomeBuildersPage() {
  return (
    <main className="min-h-screen bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {FILMS.map((film) => (
        <script
          key={film.youTubeId}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              buildVideoSchema({ youTubeId: film.youTubeId, title: film.title, description: film.label }),
            ),
          }}
        />
      ))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(FAQS)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbSchema([
              { name: "Services", path: "/services" },
              { name: "Custom Home Builders", path: PATH },
            ]),
          ),
        }}
      />

      <ServiceVideoHero
        videoSrc={HERO_VIDEO}
        posterSrc={HERO_POSTER}
        posterAlt="Aerial of a French château estate and formal grounds built by Zaveta Custom Homes in Nazareth, PA"
        eyebrow="Custom Home Builder Photography & Video"
        title="Show the Craft Behind Every Home"
        intro="Finished estates, the details that set them apart and the build that got them there — photographed and filmed for the luxury custom home builders of Bucks County, the Main Line and the Jersey Shore."
        secondaryCta={{ href: "#gallery", label: "See the Work" }}
      />

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl space-y-6 text-neutral-400">
            <p className="text-xl text-white">
              Your next client is judging your last house.
            </p>
            <p>
              A custom builder is hired on the strength of the homes already
              finished — the stonework, the millwork, the way a kitchen
              catches the morning light. OM Media photographs and films those
              homes the way they deserve: the estate from the air at golden
              hour, every room lit and composed, and the craftsmanship up
              close.
            </p>
            <p>
              We are a production company first. The same team can document
              the build from the first footing, film the homeowners on move-in
              day and keep your social media full of new work every week.
            </p>
          </div>
        </div>
      </div>

      <section
        id="gallery"
        className="scroll-mt-28 border-t border-white/10 px-3 py-20 lg:px-6 lg:py-28"
      >
        <div className="mx-auto mb-10 max-w-6xl px-3 lg:mb-14 lg:px-6">
          <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
            Selected work
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white lg:text-4xl">
            Homes we&apos;ve photographed for builders
          </h2>
        </div>
        <div className="mx-auto max-w-[1600px]">
          <ImageMosaic tiles={customBuilderMosaic} />
        </div>
      </section>

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
            What we produce for custom builders
          </h2>
          <ul className="mt-6 grid max-w-3xl grid-cols-1 gap-x-8 gap-y-3 text-neutral-400 sm:grid-cols-2">
            {CAPABILITIES.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-white">&mdash;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
            Builders we work with
          </h2>
          <div className="mt-12 space-y-16">
            {SEGMENTS.map((segment) => {
              const items = segment.projects
                .map((slug) => getProject(slug))
                .filter((project): project is Project => Boolean(project));
              return (
                <section key={segment.heading}>
                  <h3 className="text-xl font-semibold text-white">
                    {segment.heading}
                  </h3>
                  <p className="mt-3 max-w-2xl text-neutral-400">{segment.body}</p>
                  {items.length > 0 && (
                    <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
                      {items.map((project) => (
                        <li key={project.slug}>
                          <ProjectCard project={project} />
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
            Builder films
          </h2>
          <p className="mt-4 max-w-2xl text-neutral-400">
            Walkthroughs and homeowner stories that show what it&apos;s like
            to build with you.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2">
            {FILMS.map((film) => (
              <div key={film.youTubeId}>
                {/* Facade: the YouTube player only mounts on click. */}
                <BlogVideo youTubeId={film.youTubeId} title={film.title} />
                <p className="mt-3 text-sm text-neutral-500">{film.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
            How a builder shoot runs
          </h2>
          <dl className="mt-8 max-w-2xl space-y-6">
            {PROCESS.map((item) => (
              <div
                key={item.label}
                className="border-t border-white/10 pt-6 first:border-t-0 first:pt-0"
              >
                <dt className="font-semibold text-white">{item.label}</dt>
                <dd className="mt-1 text-neutral-400">{item.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
            Common questions
          </h2>
          <dl className="mt-8 max-w-2xl space-y-8">
            {FAQS.map((item) => (
              <div key={item.question}>
                <dt className="font-semibold text-white">{item.question}</dt>
                <dd className="mt-2 text-neutral-400">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
            Keep exploring
          </p>
          <ul className="mt-6 max-w-2xl space-y-3 text-neutral-400">
            <li>
              <Link href="/blog/john-gemmi-ground-up-build-new-hope" className="text-white hover:opacity-70">
                A ground-up build in New Hope with John Gemmi &rarr;
              </Link>
            </li>
            <li>
              <Link href="/services/developers" className="text-white hover:opacity-70">
                Photography and film for developers and production builders &rarr;
              </Link>
            </li>
            <li>
              <Link href="/services/social-media-management" className="text-white hover:opacity-70">
                Social media management for builders &rarr;
              </Link>
            </li>
            <li>
              <Link href="/services/real-estate-photography" className="text-white hover:opacity-70">
                Real estate and listing photography &rarr;
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <ServiceCTA
        title="Finishing a home you're proud of?"
        description="Book a short discovery call about the house, the build and where you want the work to go. We'll come back with a plan and a price."
        href="/call"
        label="Book a Discovery Call"
      />
    </main>
  );
}
