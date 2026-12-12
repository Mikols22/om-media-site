import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects/types";
import { projects } from "@/content/projects";
import { selectRelated } from "@/lib/relatedProjects";

/**
 * Three more projects at the foot of every project page — the obvious next
 * click for a reader, and the only thing linking one project page to another
 * for search. The selection rule lives in @/lib/relatedProjects so the
 * link-graph test can exercise the same code this renders.
 */
export default function RelatedProjects({ project }: { project: Project }) {
  const related = selectRelated(project, projects);

  if (related.length === 0) return null;

  return (
    <section className="border-t border-neutral-900 px-6 py-16 lg:px-12 lg:py-20">
      <h2 className="font-display text-xl uppercase tracking-[0.08em] text-white lg:text-2xl">More work</h2>
      <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((item) => {
          const cover = item.images[0];
          return (
            <li key={item.slug}>
              <Link href={`/work/${item.slug}`} className="group block">
                {cover && (
                  <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-neutral-900">
                    <Image
                      src={cover.src}
                      alt={cover.alt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <h3 className="mt-4 text-base text-white">{item.title}</h3>
                <p className="mt-1 text-sm text-neutral-500">{item.locality}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
