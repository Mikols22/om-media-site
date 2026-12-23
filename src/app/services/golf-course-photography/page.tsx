import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ServiceVideoHero from "@/components/ServiceVideoHero";
import ServiceCTA from "@/components/ServiceCTA";
import ServiceGallery from "@/components/ServiceGallery";
import { getProject } from "@/content/projects";
import type { Project } from "@/content/projects/types";
import { GOLF_SERVICE_AREAS } from "@/content/localSeo";
import { serviceGalleries } from "@/content/serviceGalleries";
import { buildBreadcrumbSchema } from "@/lib/breadcrumbSchema";
import { buildFaqSchema } from "@/lib/faqSchema";
import { buildLocalBusinessSchema } from "@/lib/localBusinessSchema";
import { buildServiceSchema } from "@/lib/serviceSchema";
import { ogCard } from "@/lib/ogImage";

const PATH = "/services/golf-course-photography";

// /golf is the portfolio and already owns "Golf Course Photography & Video",
// so this page leads with country clubs, drone and packages to avoid the two
// competing for the same search.
const title =
  "Country Club & Golf Course Photography Packages | OM Media";
// Search snippet: kept under ~160 characters so Google shows it whole.
const description =
  "Golf course and country club photography, drone flyovers and membership films — Lookaway, Doylestown, Fairmount and Rehoboth Beach. Packages quoted per club.";
// Fuller summary for structured data, where length isn't truncated.
const summary =
  "Golf course and country club photography, hole-by-hole drone flyovers and membership films by OM Media — Lookaway, Doylestown, Fairmount and Rehoboth Beach Country Club. Spotlight, Showcase and Full Club packages, quoted per club.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PATH },
  openGraph: {
    title,
    description,
    type: "website",
    images: ogCard(
      "Golf course & country club media",
      "Course aerials, clubhouse photography and membership films.",
    ),
  },
};

/**
 * Hero film: 69s of muted course and clubhouse B-roll cut from the Lookaway
 * Golf Club 25th-anniversary film, with every interview, the maintenance
 * crew, the kitchen and the end logo removed. Committed under public/media
 * rather than B2 because uploads to the bucket need Oscar's terminal; move
 * it to B2 with getAssetUrl() if that ever becomes easy. The poster is the
 * film's own first second, so the fade from still to video is seamless.
 */
const HERO_VIDEO = "/media/golf-hero.mp4";
const HERO_POSTER = "/media/golf-hero-poster.jpg";

type PackageRow = { subject: string; photo: string; video: string };

/**
 * Deliverables carried over from the old site's golf page. Prices are
 * deliberately left off — every club is quoted after a discovery call.
 */
const PACKAGES: {
  id: string;
  name: string;
  summary: string;
  bestFor: string;
  rows: PackageRow[];
}[] = [
  {
    id: "spotlight",
    name: "The Spotlight",
    summary:
      "Focused on the golf course itself, with a light refresh of the clubhouse interiors. Show off your signature holes, the tee-shot views and the waterfront holes guests remember.",
    bestFor: "Clubs that need the course looking its best, fast.",
    rows: [
      { subject: "The course", photo: "25 images", video: "3-hole tour" },
      { subject: "Clubhouse interiors", photo: "5 images", video: "1-minute tour" },
    ],
  },
  {
    id: "showcase",
    name: "Showcase",
    summary:
      "Premium content from around the whole club — the course, the clubhouse, the dining and members out playing. For a club that needs a strong voice behind its marketing.",
    bestFor: "Membership drives and a full season of social content.",
    rows: [
      { subject: "The course", photo: "25 images", video: "9-hole tour" },
      { subject: "Clubhouse interiors", photo: "5 images", video: "1-minute tour" },
      { subject: "On-course lifestyle", photo: "10 images", video: "1 reel" },
      { subject: "Food & drink", photo: "5 images", video: "1 reel" },
    ],
  },
  {
    id: "full-club",
    name: "Full Club",
    summary:
      "Every part of the club, covered properly — enough marketing material to carry the next few years. Built for major renovations, rebrands and clubs starting from scratch.",
    bestFor: "Renovations, rebrands and new websites.",
    rows: [
      { subject: "The course", photo: "36 images", video: "18-hole tour" },
      { subject: "Clubhouse interiors", photo: "10 images", video: "1-minute tour" },
      { subject: "Food & drink", photo: "5 images", video: "2 reels" },
      { subject: "Lifestyle", photo: "5 images", video: "1 reel" },
      { subject: "On-course lifestyle", photo: "25 images", video: "2 reels" },
      { subject: "Staff headshots", photo: "10 staff", video: "—" },
    ],
  },
];

const CAPABILITIES = [
  "Hole-by-hole drone flyovers and course aerials",
  "Signature-hole and tee-shot photography at sunrise and golden hour",
  "Clubhouse, dining room, bar and pro shop photography",
  "Pool, racquet, pickleball and simulator amenity coverage",
  "Lifestyle imagery of members on the course and around the club",
  "Tournament, outing and member event coverage",
  "Staff, committee and golf professional portraits",
  "Membership films and short-form reels for social",
];

const CLUB_PROJECTS = [
  "lookaway-golf-club",
  "doylestown-country-club",
  "fairmount-country-club",
  "rehoboth-beach-country-club",
];

const PROCESS = [
  {
    label: "Discovery call",
    description:
      "We talk through the club, the season you are selling and where the content will live — the website, membership materials, tournament promotion and social. That is where we price it.",
  },
  {
    label: "Course walk & shot list",
    description:
      "We plan the signature holes, the clubhouse spaces and the member moments with your team, and schedule around tee times, course maintenance and the light.",
  },
  {
    label: "Production",
    description:
      "Sunrise and golden-hour course work, drone flights, clubhouse interiors and lifestyle — stills and film in the same visit wherever we can.",
  },
  {
    label: "Delivery",
    description:
      "Fully edited, retouched photography and finished films, delivered digitally and sized for web, print and social.",
  },
];

const FAQS = [
  {
    question: "How much does golf course photography cost?",
    answer:
      "Every club is quoted individually. Price depends on the size of the property, how many holes and spaces we cover, whether video and drone are included, and how many days it takes. Book a discovery call and we will put a proposal together around one of the packages, or build one for you.",
  },
  {
    question: "Can we book photography only, or video only?",
    answer:
      "Yes. Each package can be booked as photography, video, or both. Booking both in the same visit is the most efficient way to cover a course.",
  },
  {
    question: "Do you offer a day rate instead of a package?",
    answer:
      "Yes. We also book by the day for a specific date. For a club working with us for the first time, we usually recommend a package, because it guarantees a set number of finished deliverables.",
  },
  {
    question: "Do you fly drones over golf courses?",
    answer:
      "Yes. Aerials are central to golf work. We fly hole-by-hole flyovers and overhead green-complex shots, and we schedule flights around play and maintenance crews.",
  },
  {
    question: "When is the best time of year to photograph a course?",
    answer:
      "Late spring through early autumn for green, conditioned turf, and October for fall colour. We shoot the course at sunrise and golden hour, when the shadows show off the contours and bunkering.",
  },
  {
    question: "Do you travel for golf and resort projects?",
    answer:
      "Yes. We are based in Doylestown, Pennsylvania, and regularly work from Bucks County to the New Jersey and Delaware shore. We also travel for golf and resort projects nationally.",
  },
  {
    question: "Can OM Media run the club's social media as well?",
    answer:
      "Yes. We manage social media month to month, so the content keeps working after the shoot: strategy, content days, posting and community management.",
  },
];

const localBusinessSchema = buildLocalBusinessSchema({
  path: PATH,
  serviceName: "Golf Course & Country Club Photography & Video",
  description: summary,
  areaServed: GOLF_SERVICE_AREAS,
});

const serviceSchema = buildServiceSchema({
  path: PATH,
  name: "Golf Course & Country Club Photography & Video",
  serviceType: "Golf course photography and video",
  description: summary,
  areaServed: GOLF_SERVICE_AREAS,
  audience: "Private golf clubs, country clubs and golf resorts",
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
      <h3 className="mt-3 text-sm text-white">{project.title}</h3>
      <p className="mt-1 text-xs text-neutral-500">{project.locality}</p>
    </Link>
  );
}

function PackageCard({ pkg }: { pkg: (typeof PACKAGES)[number] }) {
  return (
    <article
      id={pkg.id}
      className="flex flex-col rounded-2xl border border-white/10 bg-zinc-950 p-8 transition-colors duration-300 hover:border-white/30 lg:p-10"
    >
      <h3 className="font-display text-3xl uppercase tracking-tight text-white">
        {pkg.name}
      </h3>
      <p className="mt-4 text-neutral-400">{pkg.summary}</p>
      <p className="mt-4 text-sm text-neutral-500">
        <span className="uppercase tracking-[0.16em] text-neutral-400">Best for</span>{" "}
        — {pkg.bestFor}
      </p>

      <table className="mt-8 w-full text-left text-sm">
        <thead>
          <tr className="border-b border-white/10 text-[11px] uppercase tracking-[0.16em] text-neutral-500">
            <th scope="col" className="pb-3 font-medium">Subject</th>
            <th scope="col" className="pb-3 font-medium">Photo</th>
            <th scope="col" className="pb-3 font-medium">Video</th>
          </tr>
        </thead>
        <tbody>
          {pkg.rows.map((row) => (
            <tr key={row.subject} className="border-b border-white/5 last:border-b-0">
              <th scope="row" className="py-3 pr-3 font-normal text-white">
                {row.subject}
              </th>
              <td className="py-3 pr-3 text-neutral-400">{row.photo}</td>
              <td className="py-3 text-neutral-400">{row.video}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-auto pt-10">
        <Link
          href="/call"
          className="inline-block border border-white/30 px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:border-white"
        >
          Price this package
        </Link>
      </div>
    </article>
  );
}

export default function GolfCoursePhotographyPage() {
  const clubs = CLUB_PROJECTS.map((slug) => getProject(slug)).filter(
    (project): project is Project => Boolean(project),
  );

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
              { name: "Golf Courses & Country Clubs", path: PATH },
            ]),
          ),
        }}
      />

      <ServiceVideoHero
        videoSrc={HERO_VIDEO}
        posterSrc={HERO_POSTER}
        posterAlt="Drone view over morning mist at Lookaway Golf Club, New Hope, PA"
        eyebrow="Golf Course & Country Club Photography & Video"
        title="Every Hole, at Its Best"
        intro="Course aerials, clubhouse photography and membership films for private clubs and resorts — from Bucks County to the New Jersey and Delaware shore."
        secondaryCta={{ href: "#packages", label: "See the Packages" }}
      />

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl space-y-6 text-neutral-400">
            <p className="text-xl text-white">
              Golf is as much about scenery as it is about sport.
            </p>
            <p>
              Prospective members decide from photographs long before they
              book a tour. They are rarely deciding on the golf alone, either:
              a family weighs the dining room, the pro shop, the pool and
              whether the patio looks like somewhere to spend a Friday
              evening.
            </p>
            <p>
              OM Media photographs and films all of it — the beauty and
              challenge of the course from the air, and the lifestyle around
              it — for clubs including Lookaway Golf Club, Doylestown Country
              Club, Fairmount Country Club and Rehoboth Beach Country Club.
            </p>
          </div>
        </div>
      </div>

      <ServiceGallery images={serviceGalleries["golf-course-photography"]} />

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
            What we produce for clubs &amp; resorts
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

      <section
        id="packages"
        className="scroll-mt-28 border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28"
      >
        <div className="mx-auto max-w-6xl">
          <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
            Packages
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white lg:text-4xl">
            A full swing of golf content
          </h2>
          <div className="mt-6 max-w-2xl space-y-4 text-neutral-400">
            <p>
              Every package is a guaranteed set of finished deliverables:
              fully edited and retouched photography and produced films,
              delivered digitally to your club. Book the photography, the
              video, or both.
            </p>
            <p>
              Every club is different, so we price each one after a short
              discovery call. Prefer a day rate for a specific date? We book
              that too.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PACKAGES.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {clubs.length > 0 && (
        <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
              Clubs we&apos;ve worked with
            </h2>
            <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {clubs.map((project) => (
                <li key={project.slug}>
                  <ProjectCard project={project} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
            How a club shoot runs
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
              <Link href="/golf" className="text-white hover:opacity-70">
                The golf course portfolio &rarr;
              </Link>
            </li>
            <li>
              <Link
                href="/work/events-lookaway-golf-club"
                className="text-white hover:opacity-70"
              >
                Member events at Lookaway Golf Club &rarr;
              </Link>
            </li>
            <li>
              <Link
                href="/services/hospitality-photography"
                className="text-white hover:opacity-70"
              >
                Hospitality photography for hotels, resorts and restaurants &rarr;
              </Link>
            </li>
            <li>
              <Link
                href="/services/social-media-management"
                className="text-white hover:opacity-70"
              >
                Social media management for clubs &rarr;
              </Link>
            </li>
          </ul>
          <p className="mt-12 text-sm uppercase tracking-[0.2em] text-neutral-500">
            Where we work
          </p>
          <p className="mt-4 max-w-2xl text-neutral-400">
            Headquartered in Doylestown, Pennsylvania, with regular club work
            across Bucks County, Philadelphia and the New Jersey and Delaware
            shore — and travel for golf and resort projects nationally.
          </p>
        </div>
      </div>

      <ServiceCTA
        title="Have a course in mind?"
        description="Book a short discovery call about your club, the season you're selling and which package fits. We'll price it from there."
        href="/call"
        label="Book a Discovery Call"
      />
    </main>
  );
}
