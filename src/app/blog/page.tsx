import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/content/blog";
import { formatPostDate, readingMinutes } from "@/content/blog/types";
import { buildBreadcrumbSchema } from "@/lib/breadcrumbSchema";
import { SITE_URL } from "@/lib/site";
import { ogCard } from "@/lib/ogImage";

const title = "Journal | OM Media";
const description =
  "Field notes on real estate, hospitality, and design photography and video from the OM Media team in Doylestown, PA — plus every episode of The OM hOMe Show.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title, description, type: "website", images: ogCard("Journal", "Notes on photographing property, hospitality and design.") },
};

const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "OM Media Journal",
  description,
  url: `${SITE_URL}/blog`,
  publisher: { "@type": "Organization", name: "OM Media, LLC", url: SITE_URL },
};

export default function BlogIndexPage() {
  const [lead, ...rest] = blogPosts;

  return (
    <main className="min-h-screen bg-black pb-32 pt-40 lg:pt-52">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbSchema([{ name: "Journal", path: "/blog" }]),
          ),
        }}
      />

      <header className="mx-auto max-w-6xl px-6 lg:px-12">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
          Journal
        </p>
        <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-[-0.02em] text-white lg:text-6xl">
          Notes from behind the camera
        </h1>
        <p className="mt-8 max-w-[56ch] text-lg leading-relaxed text-neutral-400">
          What we are learning on set with builders, designers, hoteliers, and
          agents — and conversations with the people shaping the home industry
          in Bucks County and beyond.
        </p>
      </header>

      {lead && (
        <section className="mx-auto mt-20 max-w-6xl px-6 lg:px-12">
          <Link href={`/blog/${lead.slug}`} className="group block">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-950">
              <Image
                src={lead.hero.src}
                alt={lead.hero.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1152px"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </div>
            <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
              {lead.category} · {formatPostDate(lead.date)} ·{" "}
              {readingMinutes(lead)} min read
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-[-0.02em] text-white transition-colors duration-300 group-hover:text-neutral-300 lg:text-4xl">
              {lead.title}
            </h2>
            <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-neutral-400">
              {lead.description}
            </p>
          </Link>
        </section>
      )}

      <section className="mx-auto mt-24 grid max-w-6xl gap-x-10 gap-y-16 px-6 lg:grid-cols-3 lg:px-12">
        {rest.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-950">
              <Image
                src={post.hero.src}
                alt={post.hero.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-500">
              {post.category} · {readingMinutes(post)} min
            </p>
            <h3 className="mt-3 text-xl font-semibold leading-snug tracking-[-0.01em] text-white transition-colors duration-300 group-hover:text-neutral-300">
              {post.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-neutral-400">
              {post.description}
            </p>
          </Link>
        ))}
      </section>
    </main>
  );
}
