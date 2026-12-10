import type { ReactNode } from "react";
import Link from "next/link";

export default function ServiceHero({
  eyebrow,
  title,
  intro,
  serviceAreas,
  media,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  serviceAreas?: readonly string[];
  /** Optional visual for the right column. Without it the hero is unchanged. */
  media?: ReactNode;
}) {
  const content = (
    <div>
      <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
        {eyebrow}
      </p>
      <h1 className="mt-4 max-w-4xl text-5xl font-bold tracking-tighter text-white sm:text-6xl lg:text-6xl xl:text-7xl">
        {title}
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-neutral-400">{intro}</p>

      {serviceAreas && serviceAreas.length > 0 && (
        <p className="mt-4 text-sm uppercase tracking-[0.15em] text-neutral-500">
          Serving {serviceAreas.join(" · ")}
        </p>
      )}

      <Link
        href="/contact"
        className="mt-10 inline-block bg-white px-9 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-black transition-colors duration-300 hover:bg-neutral-200"
      >
        Get In Touch
      </Link>
    </div>
  );

  if (!media) {
    return (
      <div className="px-6 py-20 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-6xl">{content}</div>
      </div>
    );
  }

  return (
    <div className="px-6 py-20 lg:px-12 lg:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">{content}</div>
        <div className="lg:col-span-5">{media}</div>
      </div>
    </div>
  );
}
