import type { Metadata } from "next";
import WorkIndex from "@/components/WorkIndex";
import {
  LANDING_PAGE_HREFS,
  PORTFOLIO_CATEGORY_ORDER,
  categoryHref,
  industryItems,
} from "@/content/industries";
import { portfolioImages } from "@/content/portfolioImages";
import { projects } from "@/content/projects";
import { displayLocation } from "@/content/projects/types";
import { ogPhoto } from "@/lib/ogImage";

const title = "Our Work | OM Media";
const description =
  "Projects by OM Media — real estate, hospitality, golf, interior design and commercial photography and video across Bucks County, Philadelphia and beyond.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work" },
  openGraph: { title, description, type: "website", images: ogPhoto(
    portfolioImages["real-estate"][0]!,
    "Real estate photography by OM Media",
  ) },
};

const categories = PORTFOLIO_CATEGORY_ORDER.map((slug) => {
  const item = industryItems.find((candidate) => candidate.slug === slug);
  if (!item) {
    throw new Error(`PORTFOLIO_CATEGORY_ORDER references unknown slug: ${slug}`);
  }
  return {
    slug: item.slug,
    title: item.title,
    imageSrc: item.imageSrc,
    href: categoryHref(item.slug),
    // Landing pages always have content, so those count as populated
    // regardless of how many loose gallery images exist.
    hasGallery: item.slug in LANDING_PAGE_HREFS || (portfolioImages[item.slug] ?? []).length > 0,
  };
});

export default function WorkPage() {
  const cards = projects.map((project) => ({
    slug: project.slug,
    title: project.title,
    description: project.description,
    location: displayLocation(project),
    industries: project.industries,
    cover: project.images[0]
      ? { src: project.images[0].src, alt: project.images[0].alt }
      : undefined,
  }));

  return (
    <main className="min-h-screen bg-black pt-24 lg:pt-[120px]">
      <div className="px-6 pb-12 pt-16 lg:px-12 lg:pb-14 lg:pt-20">
        <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">Portfolio</p>
        <h1 className="mt-4 text-5xl font-bold tracking-tighter text-white sm:text-6xl lg:text-7xl">
          Our Work
        </h1>
        <p className="mt-6 max-w-xl text-lg text-neutral-400">
          Projects shot for builders, designers, clubs and agents. Pick an
          industry to narrow it down.
        </p>
      </div>

      <WorkIndex categories={categories} projects={cards} />
    </main>
  );
}
