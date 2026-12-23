import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BlogVideo from "@/components/BlogVideo";
import ServiceCTA from "@/components/ServiceCTA";
import ImageMosaic from "@/components/ImageMosaic";
import ServiceVideoHero from "@/components/ServiceVideoHero";
import { getProject } from "@/content/projects";
import type { Project } from "@/content/projects/types";
import { hospitalityMosaic } from "@/content/hospitalityGallery";
import { buildBreadcrumbSchema } from "@/lib/breadcrumbSchema";
import { buildFaqSchema } from "@/lib/faqSchema";
import { buildLocalBusinessSchema } from "@/lib/localBusinessSchema";
import { buildServiceSchema } from "@/lib/serviceSchema";
import { ogCard } from "@/lib/ogImage";
import { buildVideoSchema } from "@/lib/videoSchema";

const PATH = "/services/hospitality-photography";

const title =
  "Hotel & Resort Photography and Video | OM Media";
// Search snippet: kept under ~160 characters so Google shows it whole.
const description =
  "Hotel, resort, restaurant and private club photography and film — trusted by Hilton, Hyatt, Marriott, Miraval and The Pridwin. Bucks County, PA; worldwide.";
// Fuller summary for structured data, where length isn't truncated.
const summary =
  "Hotel, resort, restaurant and private club photography, video and social media content by OM Media — trusted by Hyatt, Hilton, Marriott, Miraval and The Pridwin. Based in Bucks County, PA; travelling worldwide.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PATH },
  openGraph: {
    title,
    description,
    type: "website",
    images: ogCard(
      "Hospitality photography & video",
      "Hotels, resorts, restaurants and private clubs.",
    ),
  },
};

/**
 * The service page for hospitality — what OM Media sells to hotels,
 * restaurants, inns and clubs. /hospitality is the portfolio (the gallery and
 * the project list); this page is the offer. They link to each other and
 * carry different titles so they do not compete for the same search.
 *
 * Every client and place named here has a published project, a film, or an
 * existing mention on the site. No turnaround, deliverable counts or prices:
 * Oscar quotes those in conversation and does not publish rates.
 */

/**
 * Hero film: ~71s of muted B-roll cut from OM Media's film for The Pridwin
 * on Shelter Island — bay and pool aerials, the lobby, library, plated food,
 * cocktails, guest rooms and the sunset — with the title card and the
 * close-ups of staff removed, and the letterbox cropped (1920×816).
 * Committed under public/media like the golf hero.
 */
const HERO_VIDEO = "/media/hospitality-hero.mp4";
const HERO_POSTER = "/media/hospitality-hero-poster.jpg";

const SEGMENTS: {
  heading: string;
  body: string;
  projects: string[];
}[] = [
  {
    heading: "Hotels & resorts",
    body: "Lobbies, rooftops, rooms and suites, restaurants and the arrival — for Tempo by Hilton in Louisville, the Residence Inn by Marriott at New Roc City, Hyatt Centric Times Square, Miraval Berkshires, The Pridwin and a waterfront hotel on Shelter Island.",
    projects: ["tempo-by-hilton-louisville", "residence-inn-new-roc-city", "hyatt-centric-times-square"],
  },
  {
    heading: "Inns, B&Bs & short-term stays",
    body: "Smaller properties live or die on their listing photos. We have shot The Mason Cottage in Cape May, the inn at Peddler's Village, None Such Farms' farm stay and mountain rentals in the Poconos.",
    projects: ["mason-cottage-cape-may", "golden-plough-inn-peddlers-village", "none-such-farms-buckingham"],
  },
  {
    heading: "Restaurants & bars",
    body: "Plates shot on the pass while they still look the way the kitchen sent them out, cocktails in the room they are served in, and the dining room full. Baci Ristorante, Chambers 19, Vela and Warwick Farm Brewing among them.",
    projects: ["baci-ristorante-food", "chambers-19-doylestown", "vela-restaurant-doylestown"],
  },
  {
    heading: "Private clubs & venues",
    body: "Course aerials, clubhouses, dining rooms and member events for Lookaway Golf Club, Doylestown Country Club, Fairmount Country Club, Rehoboth Beach Country Club and the Princeton Charter Club.",
    projects: ["lookaway-golf-club", "events-lookaway-golf-club", "rehoboth-beach-country-club"],
  },
];

const CAPABILITIES = [
  "Guest room, suite and amenity photography",
  "Architecture, exteriors and drone aerials",
  "Food, cocktail and bar photography, styled and shot on site",
  "Lifestyle imagery of guests actually using the property",
  "Event coverage — holiday brunches, galas, festivals",
  "Staff and leadership portraits",
  "Property films and short-form reels for Instagram and TikTok",
  "Ongoing social media management and monthly content days",
];

const PROCESS = [
  {
    label: "Discovery",
    description:
      "A call about the property, the season you are selling and where the images will live — your website, booking engine, listings, press and social.",
  },
  {
    label: "Shot list",
    description:
      "We build the list with your marketing team and plan the days around occupancy, service and the light, so rooms are ready and the kitchen is cooking when we arrive.",
  },
  {
    label: "Production",
    description:
      "One photographer for a restaurant menu, or a full crew for a multi-day, multi-department hotel shoot — stills, video and aerial in the same visit.",
  },
  {
    label: "Delivery",
    description:
      "Edited galleries and cut films sized for web, print and social, ready for your team to publish — or handed straight to ours if we run your social media.",
  },
];

const FAQS = [
  {
    question: "Do you travel for hotel and resort shoots?",
    answer:
      "Yes. We are based in Doylestown, Pennsylvania, and have produced hospitality work in Louisville, New York City, New Rochelle, the Hamptons, Shelter Island, the Berkshires, Cape May, Washington, DC, Breckenridge, Cancun and Costa Rica.",
  },
  {
    question: "Do you photograph restaurants and food as well as hotels?",
    answer:
      "Yes. We shoot menus, cocktails, dining rooms and kitchens for independent restaurants and hotel food and beverage teams, styled and photographed on site.",
  },
  {
    question: "Can you shoot video and social content in the same visit?",
    answer:
      "Yes. Most hospitality productions combine stills, property films, short-form reels and drone aerials, so one visit covers the website, the booking listings and the feed.",
  },
  {
    question: "Can OM Media run our social media as well?",
    answer:
      "Yes. We manage social media for restaurants and hospitality brands month to month — strategy, content days, posting and community — so the content keeps coming after the launch shoot.",
  },
  {
    question: "Will the shoot disrupt our guests or service?",
    answer:
      "We plan every shoot with your team around occupancy and service times, and work room by room so the property keeps running.",
  },
  {
    question: "How much does hospitality photography cost?",
    answer:
      "Every production is quoted to the property — the number of spaces, whether video and aerials are included, and how many days it takes. Book a call and we will put a proposal together.",
  },
];

const FILMS = [
  {
    youTubeId: "Ux34tIByT9c",
    title: "OM Hospitality - Miraval Resorts - Berkshires, MA",
    label: "Miraval Berkshires — Lenox, Massachusetts",
  },
  {
    youTubeId: "aypMge62OPM",
    title: "The Pridwin Hotel | The Hamptons NY",
    label: "The Pridwin — Shelter Island, New York",
  },
];

const AREAS_SERVED = [
  "Bucks County",
  "Philadelphia",
  "New Jersey",
  "New York",
  "United States",
  "Worldwide",
] as const;

const localBusinessSchema = buildLocalBusinessSchema({
  path: PATH,
  serviceName: "Hospitality Photography & Video",
  description: summary,
  areaServed: AREAS_SERVED,
});

const serviceSchema = buildServiceSchema({
  path: PATH,
  name: "Hospitality Photography & Video",
  serviceType: "Hotel and restaurant photography and video",
  description: summary,
  areaServed: AREAS_SERVED,
  audience: "Hotels, resorts, restaurants, inns and private clubs",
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

export default function HospitalityPhotographyPage() {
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
              { name: "Hospitality Photography & Video", path: PATH },
            ]),
          ),
        }}
      />

      <ServiceVideoHero
        videoSrc={HERO_VIDEO}
        posterSrc={HERO_POSTER}
        posterAlt="Drone view over the bay at sunrise near The Pridwin, Shelter Island, NY"
        eyebrow="Hospitality Photography & Video"
        title="Make Them Want to Stay"
        intro="Photography, film and social content for hotels, resorts, restaurants, inns and private clubs — from Bucks County to Louisville, Times Square, the Hamptons and Costa Rica."
        secondaryCta={{ href: "#gallery", label: "See the Work" }}
      />

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl space-y-6 text-neutral-400">
            <p className="text-xl text-white">
              Guests choose where to stay, eat and celebrate from a phone,
              long before they arrive.
            </p>
            <p>
              The photographs on your website, your booking listings and your
              feed are the first stay a guest has with you. OM Media makes
              that first impression match the real one — the light in the
              room, the plate as it leaves the kitchen, the terrace at golden
              hour, and the people who make the place worth coming back to.
            </p>
            <p>
              We are a production company first. The same team that shoots
              your property can film it, fly it and keep your social media
              running every month after.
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
            Hotels, tables and clubs we&apos;ve shot
          </h2>
        </div>
        <div className="mx-auto max-w-[1600px]">
          <ImageMosaic tiles={hospitalityMosaic} />
        </div>
      </section>

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
            Who we shoot for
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
            What we produce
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
            Hospitality films
          </h2>
          <p className="mt-4 max-w-2xl text-neutral-400">
            Property films that sell the feeling of a stay, not just the
            floor plan.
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
            One launch, or every month
          </h2>
          <div className="mt-6 max-w-2xl space-y-6 text-neutral-400">
            <p>
              Some properties need one production done properly — a
              renovation, a new menu, an opening season. Others need a steady
              stream of content all year. We do both, and many clients start
              with the first and move to the second.
            </p>
            <p>
              For restaurants and hotels that want it handled end to end, our{" "}
              <Link
                href="/services/social-media-management"
                className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
              >
                social media management
              </Link>{" "}
              pairs monthly content days with strategy, posting and community
              management — the same people behind the camera and behind the
              account.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
            How a production runs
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
              <Link href="/hospitality" className="text-white hover:opacity-70">
                The hospitality portfolio &rarr;
              </Link>
            </li>
            <li>
              <Link href="/portfolio/food-and-bev" className="text-white hover:opacity-70">
                Food &amp; beverage photography &rarr;
              </Link>
            </li>
            <li>
              <Link href="/golf" className="text-white hover:opacity-70">
                Golf course and private club work &rarr;
              </Link>
            </li>
            <li>
              <Link
                href="/blog/why-hotels-need-professional-photography-to-increase-bookings"
                className="text-white hover:opacity-70"
              >
                Why hotels need professional photography to increase bookings &rarr;
              </Link>
            </li>
            <li>
              <Link
                href="/blog/photographing-a-farm-stay-guests-book-sight-unseen"
                className="text-white hover:opacity-70"
              >
                Photographing a farm stay guests book sight unseen &rarr;
              </Link>
            </li>
          </ul>
          <p className="mt-12 text-sm uppercase tracking-[0.2em] text-neutral-500">
            Where we work
          </p>
          <p className="mt-4 max-w-2xl text-neutral-400">
            Headquartered in Doylestown, Pennsylvania, with regular work across
            Bucks County, Philadelphia, the New Jersey shore and New York — and
            productions as far as Colorado and Costa Rica.
          </p>
        </div>
      </div>

      <ServiceCTA
        title="Opening, renovating or launching a season?"
        description="Tell us about your hotel, restaurant or club and what you need it to say. We'll come back with a plan."
      />
    </main>
  );
}
