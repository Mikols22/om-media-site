"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type Category = { slug: string; title: string; imageSrc: string; href: string; hasGallery: boolean };
type Card = {
  slug: string;
  title: string;
  description: string;
  location: string;
  industries: string[];
  cover?: { src: string; alt: string };
};

/**
 * Industries first, then the work. Picking one filters the projects below
 * rather than navigating away: a visitor who wants real estate should see
 * real-estate projects, not a gallery of loose images with the projects a
 * page further on.
 *
 * Filtering is client-side and deliberately not in the URL. The category
 * pages at /portfolio/<slug> are the indexable, linkable per-industry pages;
 * this is a control on one page, and a crawlable ?industry= variant of it
 * would just compete with them.
 */
export default function WorkIndex({
  categories,
  projects,
}: {
  categories: Category[];
  projects: Card[];
}) {
  const [active, setActive] = useState<string | null>(null);

  const shown = active ? projects.filter((p) => p.industries.includes(active)) : projects;
  const activeCategory = categories.find((c) => c.slug === active);
  const countFor = (slug: string) => projects.filter((p) => p.industries.includes(slug)).length;

  return (
    <>
      <div className="px-6 lg:px-12">
        <h2 className="text-sm uppercase tracking-[0.2em] text-neutral-500">
          Browse by industry
        </h2>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 px-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4 lg:px-12">
        {categories.map((category) => {
          const isActive = active === category.slug;
          const count = countFor(category.slug);
          return (
            <button
              key={category.slug}
              type="button"
              onClick={() => setActive(isActive ? null : category.slug)}
              aria-pressed={isActive}
              className={`group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-xl border p-4 text-left transition-colors duration-300 ${
                isActive ? "border-white" : "border-white/10 hover:border-white/40"
              }`}
            >
              <Image
                src={category.imageSrc}
                alt=""
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                className={`object-cover transition-all duration-500 ${
                  isActive ? "opacity-90 scale-105" : "opacity-50 group-hover:opacity-80"
                }`}
              />
              <span className="relative text-sm font-semibold leading-tight text-white drop-shadow">
                {category.title}
              </span>
              <span className="relative text-xs text-neutral-300 drop-shadow">
                {count > 0 ? `${count} project${count === 1 ? "" : "s"}` : "Gallery"}
              </span>
            </button>
          );
        })}

        {/* Clearing the filter belongs in the grid, not only in a text link
            above the results — this is where people are already clicking.
            The mark is white on transparent, so it is laid over the tile
            rather than cropped to fill it. */}
        <button
          type="button"
          onClick={() => setActive(null)}
          aria-pressed={active === null}
          className={`group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-xl border bg-neutral-950 p-4 text-left transition-colors duration-300 ${
            active === null ? "border-white" : "border-white/10 hover:border-white/40"
          }`}
        >
          <Image
            src="/images/om-media-logo.png"
            alt=""
            width={200}
            height={200}
            className={`absolute left-1/2 top-[42%] w-[46%] -translate-x-1/2 -translate-y-1/2 object-contain transition-opacity duration-500 ${
              active === null ? "opacity-100" : "opacity-55 group-hover:opacity-85"
            }`}
          />
          <span className="relative text-sm font-semibold leading-tight text-white">
            All Projects
          </span>
          <span className="relative text-xs text-neutral-300">
            {projects.length} project{projects.length === 1 ? "" : "s"}
          </span>
        </button>
      </div>

      <div className="mt-14 flex flex-wrap items-baseline justify-between gap-4 px-6 lg:px-12">
        <h2 className="text-3xl font-bold tracking-tight text-white lg:text-4xl">
          {activeCategory ? activeCategory.title : "All Projects"}
        </h2>
        <div className="flex items-center gap-6 text-sm">
          {activeCategory?.hasGallery && (
            <Link
              href={activeCategory.href}
              className="text-neutral-400 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              See the full {activeCategory.title} gallery →
            </Link>
          )}
          {active && (
            <button
              type="button"
              onClick={() => setActive(null)}
              className="text-neutral-400 transition-colors hover:text-white"
            >
              Clear filter
            </button>
          )}
        </div>
      </div>

      {shown.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-4 px-6 pb-24 sm:grid-cols-2 lg:grid-cols-3 lg:px-12">
          {shown.map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="group block overflow-hidden rounded-sm bg-neutral-950"
            >
              <div className="relative aspect-[3/2] w-full overflow-hidden">
                {project.cover && (
                  <Image
                    src={project.cover.src}
                    alt={project.cover.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                )}
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
                  {project.location}
                </p>
                <h3 className="mt-3 text-xl font-bold leading-snug tracking-tight text-white">
                  {project.title}
                </h3>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-400">
                  {project.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="mt-8 px-6 pb-24 lg:px-12">
          <p className="max-w-xl text-neutral-400">
            No project pages in {activeCategory?.title} yet.
            {activeCategory?.hasGallery && (
              <>
                {" "}
                The{" "}
                <Link href={activeCategory.href} className="text-white underline underline-offset-4">
                  {activeCategory.title} gallery
                </Link>{" "}
                has the photographs.
              </>
            )}
          </p>
        </div>
      )}
    </>
  );
}
