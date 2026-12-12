import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ServiceGallery from "@/components/ServiceGallery";
import { buildBreadcrumbSchema } from "@/lib/breadcrumbSchema";
import { buildFaqSchema, type FaqItem } from "@/lib/faqSchema";
import { buildLocalBusinessSchema } from "@/lib/localBusinessSchema";
import { ogCard } from "@/lib/ogImage";

const PATH = "/studio";
const title =
  "Photo Studio in Doylestown, PA | Headshots, Branding & Podcast Studio | OM Media";
const description =
  "OM Media's studio in Doylestown, PA — professional headshots, branding portraits, video, and the podcast studio behind The OM hOMe Show. Second location in Haddonfield, NJ, or we come to you.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PATH },
  openGraph: { title, description, type: "website", images: ogCard("The Studio", "Our Doylestown space for headshots, product and podcast work.") },
};

const headshot = (n: number) =>
  `/images/portfolio/headshots/larken-${String(n).padStart(2, "0")}.jpg`;

const galleryImages = [
  { src: headshot(3), alt: "Studio headshot on a clean backdrop, Doylestown PA" },
  { src: headshot(8), alt: "Professional branding portrait with studio lighting" },
  { src: headshot(12), alt: "Executive headshot for LinkedIn and press use" },
];

const faqItems: FaqItem[] = [
  {
    question: "Where is the studio?",
    answer:
      "Our main studio is at 87 N Broad St in Doylestown borough, PA. We also shoot out of a second location in Haddonfield, NJ. Both are set up for headshots, branding portraits, and video.",
  },
  {
    question: "Can you shoot at our office instead?",
    answer:
      "Yes. We bring the full studio kit — lighting, backdrops, and grip — to your office or job site. Travel is priced by distance and quoted upfront. For teams of more than about eight people, coming to you is usually faster and cheaper than scheduling everyone into the studio.",
  },
  {
    question: "How long does a headshot session take?",
    answer:
      "An individual session runs about 30 to 45 minutes, including time to review frames on the monitor as we shoot so you leave knowing you got something you like. Team sessions run roughly 15 minutes per person once we're set up.",
  },
  {
    question: "What should I wear?",
    answer:
      "Bring two or three options in solid colors and avoid tight patterns, which can moiré on camera. We'll send a short prep guide once your date is booked, and we keep a steamer at the studio.",
  },
  {
    question: "How do I get on the podcast?",
    answer:
      "The OM hOMe Show is invite-only, and guests are leaders in the home, design, and real estate industries — builders, architects, contractors, designers, and agents. If that's you, get in touch and tell us what you'd want to talk about.",
  },
];

export default function StudioPage() {
  return (
    <main className="min-h-screen bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildLocalBusinessSchema({
              path: PATH,
              serviceName: "Headshot and Branding Photography Studio",
              description,
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFaqSchema(faqItems)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbSchema([{ name: "Studio", path: PATH }]),
          ),
        }}
      />

      <section className="px-6 pb-20 pt-40 lg:px-12 lg:pt-52">
        <div className="mx-auto max-w-6xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
            The Studio · Doylestown, PA
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-[1.05] tracking-[-0.02em] text-white lg:text-7xl">
            A room built for first impressions
          </h1>
          <p className="mt-10 max-w-[58ch] text-lg leading-relaxed text-neutral-400">
            Our studio on North Broad Street is where we shoot headshots and
            branding portraits, film brand video, and record The OM hOMe Show.
            It is a short walk from the center of Doylestown, and it is set up
            so a session takes a lunch break rather than an afternoon.
          </p>
        </div>
      </section>

      <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-950 lg:aspect-[21/9]">
        <Image
          src={headshot(6)}
          alt="Portrait session in progress at the OM Media studio in Doylestown, PA"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <section className="px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-6xl gap-x-16 lg:grid-cols-12">
          <h2 className="text-4xl font-bold tracking-[-0.02em] text-white lg:col-span-4 lg:text-5xl">
            Headshots
          </h2>
          <div className="mt-8 max-w-[52ch] space-y-6 text-lg leading-relaxed text-neutral-300 lg:col-span-7 lg:col-start-6 lg:mt-0">
            <p>
              Most professional headshots fail for the same reason: they look like
              a document rather than a person. The lighting is flat, the
              expression is held too long, and the result is something you use
              because you have to.
            </p>
            <p>
              We shoot tethered to a monitor so you can see the frames as we go.
              That one change does more for the final image than any amount of
              retouching, because you stop guessing what the camera sees and start
              adjusting in real time.
            </p>
            <p>
              Sessions are available for individuals, leadership teams, and full
              staff rosters. Everyone on a team shoot gets the same lighting and
              background, so the set looks deliberate on your website rather than
              assembled from whatever each person had on file.
            </p>
          </div>
        </div>
      </section>

      <ServiceGallery images={galleryImages} />

      <section className="px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-6xl gap-x-16 lg:grid-cols-12">
          <h2 className="text-4xl font-bold tracking-[-0.02em] text-white lg:col-span-4 lg:text-5xl">
            Branding sessions
          </h2>
          <div className="mt-8 max-w-[52ch] space-y-6 text-lg leading-relaxed text-neutral-300 lg:col-span-7 lg:col-start-6 lg:mt-0">
            <p>
              A headshot is one image. A branding session produces the library a
              business actually runs on: portraits, working shots, detail frames,
              and vertical video cut for social.
            </p>
            <p>
              We plan these around what you are going to publish over the next
              quarter rather than shooting broadly and sorting it out later. That
              means a shot list before the day, and files organized by where they
              are going when we deliver.
            </p>
            <p>
              <Link
                href="/services/branding-shoots"
                className="text-white underline decoration-white/30 underline-offset-4 transition-colors duration-300 hover:decoration-white"
              >
                More on branding shoots
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-6xl gap-x-16 lg:grid-cols-12">
          <h2 className="text-4xl font-bold tracking-[-0.02em] text-white lg:col-span-4 lg:text-5xl">
            The podcast studio
          </h2>
          <div className="mt-8 max-w-[52ch] space-y-6 text-lg leading-relaxed text-neutral-300 lg:col-span-7 lg:col-start-6 lg:mt-0">
            <p>
              The OM hOMe Show is recorded in this room. It is a one-on-one
              conversation series with the builders, architects, contractors,
              designers, and agents shaping the home industry in Bucks County and
              beyond — how they built their businesses, what went wrong, and what
              they would tell someone starting now.
            </p>
            <p>
              Episodes are recorded, edited, and published rather than streamed
              live, which means guests are not performing and nothing has to be
              right on the first take.
            </p>
            <p>
              Guests are invited rather than booked through a form. If you lead a
              business in the home, design, or real estate world and there is
              something you want to talk about,{" "}
              <Link
                href="/contact"
                className="text-white underline decoration-white/30 underline-offset-4 transition-colors duration-300 hover:decoration-white"
              >
                get in touch
              </Link>
              .
            </p>
            <p>
              <Link
                href="/services/podcast-production"
                className="text-white underline decoration-white/30 underline-offset-4 transition-colors duration-300 hover:decoration-white"
              >
                Watch every episode
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-6xl gap-x-16 lg:grid-cols-12">
          <h2 className="text-4xl font-bold tracking-[-0.02em] text-white lg:col-span-4 lg:text-5xl">
            Or we come to you
          </h2>
          <div className="mt-8 max-w-[52ch] space-y-6 text-lg leading-relaxed text-neutral-300 lg:col-span-7 lg:col-start-6 lg:mt-0">
            <p>
              Two studios: Doylestown borough, PA and Haddonfield, NJ. When
              neither is convenient, or when your own space is the better
              backdrop, we bring the studio with us — lights, backdrops, and grip.
            </p>
            <p>
              Travel is quoted by distance before you book. For larger teams it is
              usually the cheaper option, because nobody loses half a day driving.
            </p>
            <dl className="space-y-4 pt-2 text-base">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-neutral-500">
                  Studio
                </dt>
                <dd className="mt-1 text-neutral-300">
                  87 N Broad St, Doylestown, PA 18901
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-neutral-500">
                  Second location
                </dt>
                <dd className="mt-1 text-neutral-300">Haddonfield, NJ</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-[-0.02em] text-white lg:text-4xl">
            Book the studio
          </h2>
          <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-neutral-400">
            Tell us whether it is one headshot or a full team and we will send
            back times this week.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link
              href="/book"
              className="bg-white px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-black transition-colors duration-300 hover:bg-neutral-200"
            >
              Book a Session
            </Link>
            <Link
              href="/contact"
              className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/60 transition-colors duration-300 hover:text-white"
            >
              Ask a question
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
