import type { Metadata } from "next";
import Link from "next/link";
import BlogVideo from "@/components/BlogVideo";
import PortfolioGallery from "@/components/PortfolioGallery";
import ServiceCTA from "@/components/ServiceCTA";
import { categoryHref, industryItems } from "@/content/industries";
import {
  type IndustrySection,
  portfolioCategoryContent,
} from "@/content/portfolioCategories";
import { portfolioImageAlts, portfolioImages } from "@/content/portfolioImages";
import { buildLocalBusinessSchema } from "@/lib/localBusinessSchema";
import { buildBreadcrumbSchema } from "@/lib/breadcrumbSchema";
import { projectsInIndustry } from "@/content/projects";
import { displayLocation } from "@/content/projects/types";
import { SITE_URL } from "@/lib/site";
import { buildVideoSchema } from "@/lib/videoSchema";
import { ogCard, ogPhoto } from "@/lib/ogImage";

// Shared template for every industry/portfolio category — /portfolio/[slug]
// for most, /hospitality and /golf for the two with landing URLs. All content
// comes from portfolioCategories.ts; see the comment there for how `page` and
// `featured` change what renders.

function formatSlug(slug: string) {
  return slug.replace(/-/g, " ").toUpperCase();
}

// Per-category base alt text PortfolioGallery appends an index to (e.g.
// "Executive headshot 1"). Categories with a portfolioImageAlts[slug] entry
// (e.g. hospitality) use real per-image alt text instead.
const ALT_TEXT_OVERRIDES: Record<string, string> = {
  headshots: "Executive headshot photographed at the OM Media studio in Doylestown, PA",
  "real-estate": "Luxury real estate listing photography in Bucks County, PA",
  architecture: "Architectural photography of a custom home in Bucks County, PA",
  "golf-courses": "Golf course and clubhouse photography",
  "interior-design": "Interior design photography of a completed residential project",
  commercial: "Commercial photography for a business interior",
  "food-and-bev": "Food and beverage photography for a restaurant client",
  lifestyle: "Lifestyle brand photography on location",
};

export function isIndustrySlug(slug: string): boolean {
  return Object.hasOwn(portfolioImages, slug);
}

export function industryMetadata(slug: string): Metadata {
  const content = portfolioCategoryContent[slug];
  const title = content?.metaTitle ?? `${formatSlug(slug)} | OM Media`;
  const description =
    content?.metaDescription ??
    "Browse OM Media's portfolio of video production and photography.";

  // Every category page — /golf, /hospitality and all of /portfolio/* —
  // comes through here, so they all shared one generic card. They each have
  // a gallery; the first frame of it is both the most specific thing we can
  // show and the best advertisement for the category.
  //
  // Placeholders are skipped deliberately. Two categories are standing on a
  // file with "place-holder" in its name, and a card is a better share than
  // a picture we are embarrassed by.
  const first = portfolioImages[slug]?.[0];
  const usable = first && !/place-?holder/i.test(first) ? first : null;

  return {
    title,
    description,
    alternates: { canonical: categoryHref(slug) },
    openGraph: {
      title,
      description,
      type: "website",
      images: usable
        ? ogPhoto(usable, `${formatSlug(slug)} photography by OM Media`)
        : ogCard(formatSlug(slug), "Photography and video by OM Media"),
    },
  };
}

// Maps `featured` filenames to indexes into the category's image list.
// Throws on a name that isn't in the list — these pages are statically
// generated, so a typo fails the build rather than silently dropping an image.
function resolveFeatured(slug: string, images: string[], featured?: string[]) {
  if (!featured) return undefined;
  const basenames = images.map((src) => src.split("/").pop());
  return featured.map((name) => {
    const index = basenames.indexOf(name);
    if (index === -1) {
      throw new Error(
        `portfolioCategories["${slug}"].featured: "${name}" is not in portfolioImages["${slug}"]`,
      );
    }
    return index;
  });
}

function Section({ section }: { section: IndustrySection }) {
  return (
    <div className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
      {section.heading && (
        <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
          {section.heading}
        </h2>
      )}
      {section.paragraphs && (
        <div
          className={`max-w-2xl space-y-6 text-neutral-400 ${section.heading ? "mt-6" : ""}`}
        >
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      )}
      {section.link && (
        <p className="mt-6 max-w-2xl">
          <Link
            href={section.link.href}
            className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
          >
            {section.link.label} &rarr;
          </Link>
        </p>
      )}
      {section.list && (
        <ul className={`max-w-2xl space-y-3 ${section.heading || section.paragraphs ? "mt-6" : ""}`}>
          {section.list.map((item) => (
            <li key={item} className="flex items-start gap-3 text-neutral-400">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white/40" />
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function IndustryPage({ slug }: { slug: string }) {
  const images = portfolioImages[slug] ?? [];
  // Per-image alt where we have it, else the category's base string — the same
  // value PortfolioGallery renders, reused as ImageObject captions.
  const galleryAlts: string[] =
    portfolioImageAlts[slug] ??
    images.map(
      (_, index) =>
        `${ALT_TEXT_OVERRIDES[slug] ?? formatSlug(slug)} ${index + 1}`,
    );
  const content = portfolioCategoryContent[slug];
  const page = content?.page;
  const featuredIndices = resolveFeatured(slug, images, content?.featured);
  const eyebrow = industryItems.find((item) => item.slug === slug)?.title;

  const video = content?.video;
  const videoSchema = video && buildVideoSchema(video);

  const href = categoryHref(slug);
  // A project can belong to several industries, so each category page lists
  // the ones tagged into it rather than owning them exclusively.
  const relatedProjects = projectsInIndustry(slug);
  const label = page?.heading ?? eyebrow ?? formatSlug(slug);

  // "Welcome hOMe": the OM is picked out by colour rather than a mid-word
  // capital, which screen readers spell out letter by letter and which sets
  // badly in a serif. aria-label carries the plain words for anything reading
  // it aloud. Sits above the h1, never in place of it — the h1 is where the
  // search terms live.
  const kickerText = content?.kicker;
  const kicker = kickerText ? (
    <p className="mt-12 font-display text-2xl uppercase tracking-[0.06em] text-neutral-500 sm:text-3xl" aria-label={kickerText}>
      <span aria-hidden="true">
        {kickerText.replace(/home$/i, "h")}
        <span className="text-white">OM</span>e
      </span>
    </p>
  ) : null;

  // Every category page sat on Organization alone — no trail back to /work and
  // nothing describing the gallery itself. Both are cheap and both are things
  // search engines and AI crawlers read to work out what a page *is*.
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Work", path: "/work" },
    { name: label, path: href },
  ]);

  const gallerySchema =
    images.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ImageGallery",
          name: label,
          description: content?.metaDescription ?? content?.intro,
          url: `${SITE_URL}${href}`,
          numberOfItems: images.length,
          associatedMedia: images.slice(0, 25).map((src, index) => ({
            "@type": "ImageObject",
            contentUrl: src.startsWith("http") ? src : `${SITE_URL}${src}`,
            caption: galleryAlts[index],
          })),
        }
      : null;

  const schema =
    page &&
    buildLocalBusinessSchema({
      path: categoryHref(slug),
      serviceName: page.schema.serviceName,
      description: content.metaDescription,
      areaServed: page.schema.areaServed,
    });

  // "Coming soon" is only honest on a page with nothing on it. A category
  // carrying real copy, or a video, shows its own intro instead.
  const leadText =
    images.length > 0 || page || video
      ? (content?.intro ?? "A curated gallery of our finest work in this category.")
      : "Gallery coming soon. Check back as we add new work.";

  return (
    <main className={`min-h-screen bg-black ${page ? "pt-24 lg:pt-32" : "py-24 lg:py-32"}`}>
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {gallerySchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }}
        />
      )}

      {videoSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
        />
      )}

      <div className="px-6 lg:px-12">
        <Link
          href="/"
          className="inline-flex items-center text-sm font-medium uppercase tracking-[0.2em] text-neutral-500 transition-colors duration-300 hover:text-white"
        >
          ← Back to Home
        </Link>

        {kicker}

        {page ? (
          <>
            {eyebrow && (
              <p className={`${kicker ? "mt-4" : "mt-12"} text-sm uppercase tracking-[0.2em] text-neutral-500`}>
                {eyebrow}
              </p>
            )}
            <h1
              className={`${kicker || eyebrow ? "mt-4" : "mt-12"} max-w-5xl text-5xl font-bold tracking-tighter text-white sm:text-6xl lg:text-7xl`}
            >
              {page.heading}
            </h1>
          </>
        ) : (
          <h1 className={`${kicker ? "mt-4" : "mt-12"} text-5xl font-bold uppercase tracking-tighter text-white sm:text-6xl md:text-7xl lg:text-8xl`}>
            {content?.heading ?? formatSlug(slug)}
          </h1>
        )}

        <p className="mt-6 max-w-2xl text-lg text-neutral-400">{leadText}</p>
      </div>

      {images.length > 0 && (
        <div className="mt-16">
          <PortfolioGallery
            images={images}
            alt={portfolioImageAlts[slug] ?? ALT_TEXT_OVERRIDES[slug] ?? formatSlug(slug)}
            featuredIndices={featuredIndices}
          />
        </div>
      )}

      {relatedProjects.length > 0 && (
        <section className="mt-20 border-t border-white/10 px-6 py-20 lg:mt-28 lg:px-12 lg:py-28">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
            Projects
          </h2>
          <ul className="mt-8 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProjects.map((related) => (
              <li key={related.slug}>
                <Link
                  href={`/work/${related.slug}`}
                  className="group block text-neutral-400 transition-colors hover:text-white"
                >
                  <span className="block text-xs uppercase tracking-[0.2em] text-neutral-600">
                    {displayLocation(related)}
                  </span>
                  <span className="mt-2 block text-lg font-bold leading-snug tracking-tight text-white">
                    {related.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {video && (
        <section className="mt-20 border-t border-white/10 px-6 py-20 lg:mt-28 lg:px-12 lg:py-28">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
            {video.heading ?? "On Film"}
          </h2>
          <div className="mt-8 max-w-4xl">
            <BlogVideo youTubeId={video.youTubeId} title={video.title} />
            {video.caption && (
              <p className="mt-5 text-sm text-neutral-500">{video.caption}</p>
            )}
          </div>
        </section>
      )}

      {page && (
        <>
          <div className="mt-20 lg:mt-28">
            {page.sections.map((section, index) => (
              <Section key={section.heading ?? index} section={section} />
            ))}
          </div>
          <ServiceCTA title={page.cta.title} description={page.cta.description} />
        </>
      )}
    </main>
  );
}
