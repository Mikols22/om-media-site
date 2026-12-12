import type { Metadata } from "next";
import ServiceCTA from "@/components/ServiceCTA";
import ServiceHero from "@/components/ServiceHero";
import VideoLibrary from "@/components/VideoLibrary";
import { LOCAL_SERVICE_AREAS } from "@/content/localSeo";
import { videoLibrary } from "@/content/videoLibrary";
import { buildBreadcrumbSchema } from "@/lib/breadcrumbSchema";
import { buildLocalBusinessSchema } from "@/lib/localBusinessSchema";
import { buildVideoListSchema } from "@/lib/videoSchema";
import { ogCard } from "@/lib/ogImage";

const PATH = "/services/podcast-production";

// Mirrors the VideoLibrary filter below, so the markup matches what renders.
const episodes = videoLibrary.filter((video) =>
  video.categories.includes("The OM hOMe Show"),
);
const title =
  "The OM hOMe Show | Podcast Production in Doylestown, PA | OM Media";
const description =
  "The OM hOMe Show is a podcast produced by OM Media in our Doylestown, PA studio, featuring builders, designers, realtors, and hospitality leaders from Bucks County and Philadelphia.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services/podcast-production" },
  openGraph: {
    title,
    description,
    type: "website",
    images: ogCard("Podcast production", "Full-service filming and editing, in our studio or yours."),
  },
};

// Apple Podcasts and Spotify links aren't available yet — add them back
// here (and restore the platform list in the copy above) once supplied.
// YouTube points at the channel, same URL as the Footer's social link.
const LISTEN_LINKS = [
  { label: "YouTube", href: "https://www.youtube.com/@ommediallc" },
];

const localBusinessSchema = buildLocalBusinessSchema({
  path: PATH,
  serviceName: "Podcast Production",
  description,
});

export default function PodcastProductionPage() {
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
            buildVideoListSchema({
              videos: episodes,
              path: PATH,
              listName: "The OM hOMe Show — Episodes",
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbSchema([
              { name: "Services", path: "/services" },
              { name: "Podcast Production", path: PATH },
            ]),
          ),
        }}
      />

      <ServiceHero
        eyebrow="Podcast Production"
        title="The OM hOMe Show"
        intro="A one-on-one podcast experience for the people building, designing, and selling the spaces around us."
        serviceAreas={LOCAL_SERVICE_AREAS}
      />

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl space-y-6 text-neutral-400">
            <p>
              The OM hOMe Show is a podcast produced by OM Media and hosted by
              Oscar Mikols, built for professionals in real estate, design,
              construction, and hospitality who have a story worth telling.
            </p>
            <p>
              Each episode is an invitation. We sit down in our Doylestown
              studio and talk through your business — how you got here, what
              you&apos;ve built, and the thinking behind the way you work.
              It&apos;s a conversation, not an interview, and you leave with
              content that positions you as a voice in your industry.
            </p>
            <p>
              Season one is available now on YouTube.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
            Watch season one
          </h2>
          <p className="mt-6 max-w-2xl text-neutral-400">
            Every episode so far, in order.
          </p>
          <div className="mt-12">
            <VideoLibrary only={["The OM hOMe Show"]} showFilters={false} initialCount={9} />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
            Who&apos;s on the show
          </h2>
          <div className="mt-6 max-w-2xl space-y-6 text-neutral-400">
            <p>
              We record with builders, interior designers, architects,
              realtors, hospitality leaders, and golf course general managers.
              People whose work is visible and whose decisions shape what gets
              built and how it gets sold.
            </p>
            <p>
              The show is invitation-based, though we&apos;re always open to
              hearing from people who think they&apos;d be a fit.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
            What you walk away with
          </h2>
          <div className="mt-6 max-w-2xl space-y-6 text-neutral-400">
            <p>
              Every appearance is produced as a content asset, not just an
              episode. Depending on the package, that includes a
              professionally engineered audio cut, a full cinematic video
              edit, short-form social reels, behind-the-scenes photography,
              branded quote graphics, and an SEO-optimized article recap.
            </p>
            <p>
              Episodes are recorded in studio, edited, and sent to you for
              approval before anything publishes. Once you sign off, the
              episode goes live on YouTube.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
            Why it works
          </h2>
          <p className="mt-6 max-w-2xl text-neutral-400">
            Most business owners in these industries are excellent at what they
            do and invisible online. A podcast appearance solves that in a
            single afternoon — you get a body of content that would take
            months of posting to accumulate, and it exists in a format people
            actually finish.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
            Listen to season one
          </h2>
          <div className="mt-6 flex flex-wrap gap-4">
            {LISTEN_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/30 px-7 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:border-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
            Where We Record
          </p>
          <p className="mt-4 max-w-2xl text-neutral-400">
            Our studio in Doylestown, Pennsylvania. Sessions are scheduled in
            advance with a dedicated engineer on site.
          </p>
        </div>
      </div>

      <ServiceCTA
        title="Think you'd be a good fit?"
        description="Tell us about yourself."
      />
    </main>
  );
}
