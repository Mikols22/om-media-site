import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectVideoEmbed from "@/components/ProjectVideoEmbed";
import PortfolioGallery from "@/components/PortfolioGallery";
import RelatedProjects from "@/components/RelatedProjects";
import ServiceCTA from "@/components/ServiceCTA";
import { categoryHref, industryItems } from "@/content/industries";
import { getProject, projects } from "@/content/projects";
import {
  displayLocation,
  hasMultipleShoots,
  imagesForShoot,
  projectDate,
} from "@/content/projects/types";
import { buildBreadcrumbSchema } from "@/lib/breadcrumbSchema";
import { SITE_URL } from "@/lib/site";
import { buildVideoSchema } from "@/lib/videoSchema";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const title = `${project.title} | OM Media`;
  return {
    title,
    description: project.description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.description,
      type: "article",
      // A page-level `openGraph` REPLACES the root layout's rather than
      // merging into it, so siteName/locale/url have to be restated here or
      // they vanish from the page. Measured on the live site: project pages
      // were shipping with no og:site_name, no og:locale and no og:url.
      siteName: "OM Media",
      locale: "en_US",
      url: `/work/${project.slug}`,
      // No `images` key on purpose — opengraph-image.tsx in this segment
      // supplies it, and adds the width/height/type that platforms need.
      // See the comment at the top of that file before changing this.
    },
  };
}

function absolute(src: string) {
  return src.startsWith("http") ? src : `${SITE_URL}${src}`;
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const location = displayLocation(project);
  const date = projectDate(project);
  const multipleShoots = hasMultipleShoots(project);
  const href = `/work/${project.slug}`;

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Work", path: "/work" },
    { name: project.title, path: href },
  ]);

  const gallerySchema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: project.title,
    description: project.description,
    url: `${SITE_URL}${href}`,
    ...(date ? { dateCreated: date } : {}),
    contentLocation: { "@type": "Place", name: location },
    numberOfItems: project.images.length,
    associatedMedia: project.images.map((image) => ({
      "@type": "ImageObject",
      contentUrl: absolute(image.src),
      caption: image.caption ?? image.alt,
    })),
  };

  // YouTube gets the full helper (it knows the thumbnail and watch URLs).
  // A Cloudflare Stream film has no public watch page, so it is described by
  // its embed instead of pretending to a URL that does not exist.
  // YouTube gets the full helper (it knows the thumbnail and watch URLs).
  // A Cloudflare Stream film has no public watch page, so it is described by
  // its embed instead of pretending to a URL that does not exist.
  const videoSchemas = (project.videos ?? []).map((video) =>
    video.youTubeId
      ? buildVideoSchema({
          youTubeId: video.youTubeId,
          title: video.title,
          description: project.description,
        })
      : {
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: video.title,
          description: project.description,
          embedUrl: `https://iframe.videodelivery.net/${video.streamUid}`,
          ...(date ? { uploadDate: date } : {}),
          ...(project.images[0] ? { thumbnailUrl: absolute(project.images[0].src) } : {}),
        },
  );

  const industryLinks = project.industries
    .map((industrySlug) => {
      const item = industryItems.find((candidate) => candidate.slug === industrySlug);
      return item ? { label: item.title, href: categoryHref(industrySlug) } : null;
    })
    .filter((entry): entry is { label: string; href: string } => entry !== null);

  return (
    <main className="min-h-screen bg-black pt-24 lg:pt-[120px]">
      {[breadcrumbSchema, gallerySchema, ...videoSchemas]
        .filter(Boolean)
        .map((schema, index) => (
          <script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}

      <div className="px-6 lg:px-12">
        <Link
          href="/work"
          className="inline-flex items-center text-sm font-medium uppercase tracking-[0.2em] text-neutral-500 transition-colors duration-300 hover:text-white"
        >
          ← All Work
        </Link>

        <p className="mt-12 text-sm uppercase tracking-[0.2em] text-neutral-500">
          {location}
        </p>
        <h1 className="mt-4 max-w-5xl text-4xl font-bold tracking-tighter text-white sm:text-5xl lg:text-6xl">
          {project.title}
        </h1>

        <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-sm text-neutral-400">
          <span>
            <span className="text-neutral-600">Services </span>
            {project.services.join(", ")}
          </span>
          {industryLinks.length > 0 && (
            <span>
              <span className="text-neutral-600">Industries </span>
              {industryLinks.map((link, index) => (
                <span key={link.href}>
                  {index > 0 && ", "}
                  <Link href={link.href} className="underline-offset-4 hover:underline">
                    {link.label}
                  </Link>
                </span>
              ))}
            </span>
          )}
          {project.credits?.map((credit) => (
            <span key={credit.name}>
              <span className="text-neutral-600">{credit.role} </span>
              {credit.url ? (
                <a
                  href={credit.url}
                  target="_blank"
                  rel="noopener"
                  className="underline-offset-4 hover:underline"
                >
                  {credit.name}
                </a>
              ) : (
                credit.name
              )}
            </span>
          ))}
        </div>

        <div className="mt-10 max-w-2xl space-y-6 text-lg text-neutral-400">
          {project.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      {/* One shoot renders as a single gallery. Several render in sections, so
          a winter set and a summer set of the same house read as two visits
          rather than one confusingly inconsistent sequence. */}
      {multipleShoots
        ? project.shoots.map((shoot) => {
            const shootImages = imagesForShoot(project, shoot.id);
            if (shootImages.length === 0) return null;
            return (
              <section key={shoot.id} className="mt-16">
                <div className="px-6 lg:px-12">
                  <h2 className="text-2xl font-bold tracking-tight text-white lg:text-3xl">
                    {shoot.label ?? "Shoot"}
                  </h2>
                  {shoot.date && (
                    <p className="mt-2 text-sm uppercase tracking-[0.2em] text-neutral-500">
                      {new Date(`${shoot.date}T12:00:00Z`).toLocaleDateString("en-US", {
                        month: "long",
                        year: "numeric",
                        timeZone: "UTC",
                      })}
                    </p>
                  )}
                </div>
                <div className="mt-8">
                  <PortfolioGallery
                    layout="grid"
                    images={shootImages.map((image) => image.src)}
                    alt={shootImages.map((image) => image.alt)}
                  />
                </div>
              </section>
            );
          })
        : project.images.length > 0 && (
            <div className="mt-16">
              <PortfolioGallery
                layout="grid"
                images={project.images.map((image) => image.src)}
                alt={project.images.map((image) => image.alt)}
              />
            </div>
          )}

      {project.floorPlans && project.floorPlans.length > 0 && (
        <section className="mt-20 border-t border-white/10 px-6 py-20 lg:mt-28 lg:px-12 lg:py-28">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
            Floor Plans
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            {project.floorPlans.map((plan) => (
              <figure key={plan.src} className="bg-white p-4">
                {/* On white: floor plans are line drawings and vanish on the
                    site's black. */}
                <Image
                  src={plan.src}
                  alt={plan.alt}
                  width={1600}
                  height={1200}
                  className="h-auto w-full object-contain"
                />
                {plan.caption && (
                  <figcaption className="pt-3 text-sm text-neutral-600">{plan.caption}</figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      )}

      {project.videos && project.videos.length > 0 && (
        <section className="mt-20 border-t border-white/10 px-6 py-20 lg:mt-28 lg:px-12 lg:py-28">
          <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
            {project.videos.length > 1 ? "Films" : "On Film"}
          </h2>
          <div
            className={`mt-8 grid gap-10 ${
              project.videos.length > 1 ? "lg:grid-cols-2" : "max-w-4xl"
            }`}
          >
            {project.videos.map((video) => (
              <div key={video.youTubeId ?? video.streamUid}>
                <ProjectVideoEmbed video={video} />
                <p className="mt-3 text-sm text-neutral-400">{video.title}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <RelatedProjects project={project} />

      <ServiceCTA
        title="Have a project like this?"
        description="Tell us what you're building and what you need it to do."
      />
    </main>
  );
}
