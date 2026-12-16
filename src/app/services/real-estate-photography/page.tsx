import type { Metadata } from "next";
import BlogVideo from "@/components/BlogVideo";
import ServiceCTA from "@/components/ServiceCTA";
import ServiceGallery from "@/components/ServiceGallery";
import ServiceHero from "@/components/ServiceHero";
import { serviceGalleries } from "@/content/serviceGalleries";
import { buildBreadcrumbSchema } from "@/lib/breadcrumbSchema";
import { buildFaqSchema } from "@/lib/faqSchema";
import { buildLocalBusinessSchema } from "@/lib/localBusinessSchema";
import { ogCard } from "@/lib/ogImage";

const PATH = "/services/real-estate-photography";

const title =
  "Real Estate Photography | Bucks County & Philadelphia | OM Media";
const description =
  "Real estate photography and video for agents, brokerages and builders in Doylestown, Bucks County and the Philadelphia region. Interiors, exteriors, aerial and property films.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PATH },
  openGraph: {
    title,
    description,
    type: "website",
    images: ogCard(
      "Real estate photography",
      "Listing work for agents, brokerages and builders across Bucks County.",
    ),
  },
};

/**
 * Everything on this page is grounded in work that exists in this repo.
 *
 * NOTHING ABOUT TURNAROUND, DELIVERY COUNTS OR PRICE APPEARS HERE, and that
 * is not an oversight. Those are the two questions agents actually ask, so
 * they are worth adding — but only once Oscar states them. A invented
 * "next-day delivery" on a service page is a promise the business then has
 * to keep.
 *
 * Capabilities are limited to what the site already evidences elsewhere:
 * interiors and exteriors, aerial, property films, architecture and interior
 * design features, agent branding, and new-construction documentation (the
 * Zaveta builds). Twilight, floor plans, virtual tours and Matterport are
 * deliberately absent — plausible for a studio like this, but unevidenced.
 */
const CAPABILITIES = [
  "Listing photography — interiors and exteriors",
  "Aerial and drone coverage",
  "Property films and walkthrough video",
  "Architecture and interior design features",
  "New construction and builder documentation",
  "Agent and team branding portraits",
];

const PROCESS = [
  {
    label: "Book the shoot",
    description:
      "Tell us the property, the access, and the date the listing goes live. We plan around the light rather than the calendar where we can.",
  },
  {
    label: "On site",
    description:
      "We shoot the house as a buyer moves through it — approach, entry, the rooms that sell it, then the land and the view from above.",
  },
  {
    label: "Post",
    description:
      "Colour, verticals, window pulls and clean-up, edited for how the images will actually be seen: a phone screen, at speed, in a feed.",
  },
  {
    label: "Delivery",
    description:
      "A gallery sized for MLS, print and social, ready to hand to your marketing team or post directly.",
  },
];

const FAQS = [
  {
    question: "Do you photograph listings outside Bucks County?",
    answer:
      "Yes. We are based in Doylestown and work throughout Bucks County and the Philadelphia region, across New Jersey and New York, and we travel for commercial and hospitality work.",
  },
  {
    question: "Do you work with individual agents or only brokerages?",
    answer:
      "Both. Much of our listing work comes from individual agents and teams, and we also work directly with brokerages and with builders on their own properties.",
  },
  {
    question: "Do you shoot video as well as stills?",
    answer:
      "Yes. Property films, walkthrough video and aerial footage can be booked alongside a photography shoot or on their own.",
  },
  {
    question: "Can you photograph a home that is still under construction?",
    answer:
      "Yes. We document builds in progress for custom home builders, from ground-breaking through to the finished property, including long-running time-lapse coverage.",
  },
];

const localBusinessSchema = buildLocalBusinessSchema({
  path: PATH,
  serviceName: "Real Estate Photography",
  description,
});

export default function RealEstatePhotographyPage() {
  return (
    <main className="min-h-screen bg-black pt-24 lg:pt-[120px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFaqSchema(FAQS)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbSchema([
              { name: "Services", path: "/services" },
              { name: "Real Estate Photography", path: PATH },
            ]),
          ),
        }}
      />

      <ServiceHero
        eyebrow="Real Estate Photography"
        title="The Photography a Listing Deserves"
        intro="Listing photography and video for agents, brokerages and builders across Bucks County, Doylestown and the Philadelphia region."
      />

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl space-y-6 text-neutral-400">
            <p>Buyers decide on a phone, in about two seconds.</p>
            <p>
              A listing lives or dies on its first image. We photograph
              property the way a buyer actually arrives at it — the approach,
              the room that sells the house, the land it sits on — and we
              finish it so it holds up at thumbnail size and at full screen.
            </p>
            <p>
              Most of our work is repeat work. Agents send us the next one
              because the last one moved.
            </p>
          </div>
        </div>
      </div>

      <ServiceGallery images={serviceGalleries["real-estate-photography"]} />

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
            What we shoot
          </h2>
          <ul className="mt-6 grid max-w-3xl grid-cols-1 gap-x-8 gap-y-3 text-neutral-400 sm:grid-cols-2">
            {CAPABILITIES.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="text-white">&mdash;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-2xl text-neutral-400">
            From a single listing to an entire development, and from a
            townhouse to a tenant floor at 120 Broadway in lower Manhattan.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
            A property film
          </h2>
          <p className="mt-4 max-w-2xl text-neutral-400">
            A 30-acre estate in New Hope, listed at $4.995M with Nick Esser of
            Addison Wolfe.
          </p>
          <div className="mt-8">
            {/* Facade: the YouTube player only mounts on click, so the page
                does not pay for an iframe on load. */}
            <BlogVideo
              youTubeId="80_srl-pDjU"
              title="$4.995M New Hope Estate on 30 Acres | Paxson Hill Farm | Nick Esser - Addison Wolfe"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
            How a shoot runs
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
            Who we shoot for
          </h2>
          <div className="mt-6 max-w-2xl space-y-6 text-neutral-400">
            <p>
              Agents and teams at Kurfiss Sotheby&apos;s International Realty,
              Class-Harlan Real Estate, Addison Wolfe Real Estate, Compass,
              Coldwell Banker Hearthside, eXp and RE/MAX — alongside custom
              home builders, architects and interior designers across the
              region.
            </p>
            {/* 8,000+ is the business's own count across its full history,
                confirmed by Oscar on 16 Dec 2026. It is NOT the 78 projects
                published in content/projects — that is only what has been
                uploaded to this site, and reading a portfolio folder as a
                career total understated the work by two orders of magnitude. */}
            <p>
              More than eight thousand properties photographed since 2017.
            </p>
          </div>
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
            Where We Work
          </p>
          <p className="mt-4 max-w-2xl text-neutral-400">
            Doylestown, Buckingham, New Hope, Newtown, Solebury, Warrington and
            across Bucks County — with regular work in Philadelphia, the Main
            Line, New Jersey and New York.
          </p>
        </div>
      </div>

      <ServiceCTA
        title="Have a listing coming up?"
        description="Send us the property and the date it goes live, and we'll take it from there."
      />
    </main>
  );
}
