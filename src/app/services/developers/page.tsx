import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BlogVideo from "@/components/BlogVideo";
import ImageMosaic from "@/components/ImageMosaic";
import ServiceCTA from "@/components/ServiceCTA";
import ServiceVideoHero from "@/components/ServiceVideoHero";
import { developerMosaic } from "@/content/developerGallery";
import { getProject } from "@/content/projects";
import type { Project } from "@/content/projects/types";
import { buildBreadcrumbSchema } from "@/lib/breadcrumbSchema";
import { buildFaqSchema } from "@/lib/faqSchema";
import { buildLocalBusinessSchema } from "@/lib/localBusinessSchema";
import { buildServiceSchema } from "@/lib/serviceSchema";
import { ogCard } from "@/lib/ogImage";
import { buildVideoSchema } from "@/lib/videoSchema";

const PATH = "/services/developers";

const title =
  "Real Estate Developer Photography & Video | OM Media";
// Search snippet: kept under ~160 characters so Google shows it whole.
const description =
  "Drone, photography and lifestyle film for real estate developers and production builders — Ryan Homes, NV Homes and Larken Associates across PA and NJ.";
// Fuller summary for structured data, where length isn't truncated.
const summary =
  "Photography, drone and film for real estate developers and production home builders — new communities, model homes, amenities, multifamily and mixed-use, build-out aerials and lifestyle films. Trusted by Ryan Homes, NV Homes and Larken Associates across Pennsylvania and New Jersey.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PATH },
  openGraph: {
    title,
    description,
    type: "website",
    images: ogCard(
      "Developers",
      "Communities, models and amenities — photographed and filmed.",
    ),
  },
};

/**
 * The offer page for large-scale real estate developers and production home
 * builders — the page Oscar sends to developer leads by email, so it leads
 * with the film and the gallery and names real clients. Luxury custom home
 * builders have their own page (/services/custom-home-builders); keep their
 * work off this one. Every client named here has a published project or film
 * on the site. Toll Brothers and other national builders are the audience,
 * not clients: never name one here until there is work to show.
 * No prices or turnaround promises — quoted after a discovery call.
 */

/**
 * Hero film: ~66s of muted B-roll cut from OM Media's Ryan Homes film for
 * Kings Meadow — community aerials, the entrance monument, model exteriors
 * and interiors, townhomes and the build-out from the air. The rendered site
 * plan at the open and the Ryan Homes / Kings Meadow end cards are removed.
 * Committed under public/media like the golf and hospitality heroes.
 */
const HERO_VIDEO = "/media/developers-hero.mp4";
const HERO_POSTER = "/media/developers-hero-poster.jpg";

const SEGMENTS: {
  heading: string;
  body: string;
  projects: string[];
}[] = [
  {
    heading: "National & production builders",
    body: "Townhome communities for Ryan Homes, the Kings Meadow lifestyle film that opens this page, and a twins-and-towns community film at Stone Harbor Lakes for NV Homes.",
    projects: ["townhome-community-williamstown"],
  },
  {
    heading: "Multifamily communities",
    body: "Apartment and townhome communities for Larken Associates across New Jersey and the Lehigh Valley — twilight aerials, pools and clubhouses, leasing offices and model apartments, phase after phase.",
    projects: ["trailside-village-easton", "an-apartment-community-hillsborough", "apartment-community-readington-larken"],
  },
  {
    heading: "Mixed-use & commercial",
    body: "Downtown lofts and The Pinnacle in Bethlehem, shopping centres, office parks and industrial space — photographed and flown for leasing and investor decks.",
    projects: ["pinnacle-bethlehem-larken", "shopping-center-allentown-larken", "industrial-park-flemington-larken"],
  },
  {
    heading: "New communities & amenities",
    body: "New-construction homes in West Chester and Moorestown, the Mansfield Meadows clubhouse and pool, and an apartment community in Cherry Hill — photographed as each phase is finished and ready to sell.",
    projects: ["new-construction-west-chester", "mansfield-meadows-clubhouse", "apartment-community-cherry-hill"],
  },
];

const CAPABILITIES = [
  "Community and site aerials, from first lots to final phase",
  "Model home photography, interiors and twilight exteriors",
  "Quick move-in home listings, shot to your brand standard",
  "Amenity, clubhouse and pool photography",
  "Multifamily, leasing-office and model-apartment photography",
  "Build-out aerials and construction progress, phase by phase",
  "Lifestyle films with talent, for websites and paid social",
  "Short-form reels and ongoing social media content",
];

const PROCESS = [
  {
    label: "Discovery call",
    description:
      "We talk through the community, the phase you're selling, your brand standards and where the content will live — your website, Zillow and listing feeds, sales-center screens, brochures and paid social. That's where we price it.",
  },
  {
    label: "Shot list & scheduling",
    description:
      "We plan around model readiness, landscaping, staging and the light, and book twilight and aerials for the evenings that will actually deliver them.",
  },
  {
    label: "Production",
    description:
      "Stills, drone and film in the same visit wherever we can — and return trips as phases finish, so the whole community reads as one consistent set.",
  },
  {
    label: "Delivery",
    description:
      "Edited galleries and cut films sized for web, MLS, print and social, delivered digitally and ready for your marketing and sales teams to use.",
  },
];

const FAQS = [
  {
    question: "Do you work with national and production home builders?",
    answer:
      "Yes. We've photographed and filmed model homes, townhome communities and sales offices for Ryan Homes, a community film for NV Homes at Stone Harbor Lakes, and the Kings Meadow lifestyle film for Ryan Homes — and we work to a builder's brand standards and shot lists.",
  },
  {
    question: "Can you cover a community across every phase?",
    answer:
      "Yes. Developers like Larken Associates bring us back building after building, so we keep the angles, light and edit consistent from the first aerial over open lots to the finished amenities.",
  },
  {
    question: "Do you document construction progress?",
    answer:
      "Yes. We fly and photograph communities from site work and the first lots through each phase of the build-out, so sales and investors can see the community taking shape.",
  },
  {
    question: "Do you shoot lifestyle video with talent?",
    answer:
      "Yes. Our community films pair aerials and model interiors with talent living in the home, cut for the website, sales-center screens and paid social.",
  },
  {
    question: "Where do you work?",
    answer:
      "We're based in Doylestown, Pennsylvania, and work across Pennsylvania, New Jersey, Delaware and New York — Bucks, Montgomery, Chester and Berks counties, the Lehigh Valley, and central and South Jersey — and travel for builders further afield.",
  },
  {
    question: "How much does builder and developer photography cost?",
    answer:
      "Every community is quoted to the job — the number of homes or buildings, whether drone, twilight and film are included, and how many visits it takes. Book a discovery call and we'll put a proposal together.",
  },
];

const FILMS = [
  {
    youTubeId: "4OwVjUuv5yw",
    title: "Larken Associates - Community Living Portfolio",
    label: "Larken Associates — Community Living Portfolio",
  },
  {
    youTubeId: "1EiYZr2ADbU",
    title: "Stone Harbor Lakes Twins and Towns - NV Homes",
    label: "NV Homes — Stone Harbor Lakes Twins & Towns",
  },
];

const AREAS_SERVED = [
  "Pennsylvania",
  "New Jersey",
  "Delaware",
  "New York",
  "United States",
] as const;

const localBusinessSchema = buildLocalBusinessSchema({
  path: PATH,
  serviceName: "Real Estate Developer & Production Builder Photography & Video",
  description: summary,
  areaServed: AREAS_SERVED,
});

const serviceSchema = buildServiceSchema({
  path: PATH,
  name: "Real Estate Developer & Production Builder Photography & Video",
  serviceType: "Real estate developer photography and video",
  description: summary,
  areaServed: AREAS_SERVED,
  audience: "Real estate developers and production home builders",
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

export default function DevelopersPage() {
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
              { name: "Developers", path: PATH },
            ]),
          ),
        }}
      />

      <ServiceVideoHero
        videoSrc={HERO_VIDEO}
        posterSrc={HERO_POSTER}
        posterAlt="Aerial over a new Ryan Homes community at Kings Meadow"
        eyebrow="Developer & Production Builder Photography & Video"
        title="Sell the Community Before It's Finished"
        intro="Community aerials, model homes, amenities and lifestyle films for real estate developers and production home builders — Ryan Homes, NV Homes and Larken Associates across Pennsylvania and New Jersey."
        secondaryCta={{ href: "#gallery", label: "See the Work" }}
      />

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl space-y-6 text-neutral-400">
            <p className="text-xl text-white">
              Buyers choose a community from a phone, often before the
              streets are paved.
            </p>
            <p>
              New homes are sold off the model, the aerial and the feeling
              of the place long before every lot is built. OM Media gives your
              sales and marketing teams that feeling — the community from the
              air at golden hour, the model staged and lit, the amenities full
              of life — and keeps it consistent from the first phase to the
              last.
            </p>
            <p>
              We are a production company first. The same team photographs
              the models, flies the site, films the lifestyle content and
              comes back for every phase, so you work with one partner from
              the first lots to the last.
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
            Communities, models and builds we&apos;ve shot
          </h2>
        </div>
        <div className="mx-auto max-w-[1600px]">
          <ImageMosaic tiles={developerMosaic} />
        </div>
      </section>

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
            What we produce for developers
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
            Who we work with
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
            Community films
          </h2>
          <p className="mt-4 max-w-2xl text-neutral-400">
            Films that sell the way of life, not just the floor plan.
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
            How a community shoot runs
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
              <Link href="/multifamily" className="text-white hover:opacity-70">
                The multifamily and community portfolio &rarr;
              </Link>
            </li>
            <li>
              <Link href="/services/custom-home-builders" className="text-white hover:opacity-70">
                Photography and film for luxury custom home builders &rarr;
              </Link>
            </li>
            <li>
              <Link href="/services/video-production" className="text-white hover:opacity-70">
                Video production &rarr;
              </Link>
            </li>
            <li>
              <Link href="/services/social-media-management" className="text-white hover:opacity-70">
                Social media management for developers &rarr;
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <ServiceCTA
        title="Launching a community or a new phase?"
        description="Book a short discovery call about the community, the phase you're selling and what your sales team needs. We'll come back with a plan and a price."
        href="/call"
        label="Book a Discovery Call"
      />
    </main>
  );
}
