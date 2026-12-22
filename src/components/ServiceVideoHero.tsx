"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/**
 * Full-bleed service-page hero: a muted, looping film behind the headline
 * (golf and hospitality so far).
 *
 * The still is always rendered first (and is the LCP image); the film fades
 * in over it once it is actually playing, so a slow connection or a blocked
 * autoplay never shows a black box. Visitors who ask for reduced motion get
 * the still only. With no `videoSrc` the hero is simply the still.
 */
export default function ServiceVideoHero({
  videoSrc,
  posterSrc,
  posterAlt,
  eyebrow,
  title,
  intro,
  primaryCta = { href: "/call", label: "Book a Discovery Call" },
  secondaryCta,
}: {
  videoSrc?: string | null;
  posterSrc: string;
  posterAlt: string;
  eyebrow: string;
  title: string;
  intro: string;
  primaryCta?: { href: string; label: string };
  /** In-page anchor (e.g. "#packages") or route. */
  secondaryCta?: { href: string; label: string };
}) {
  const reduceMotion = usePrefersReducedMotion();
  const [isPlaying, setIsPlaying] = useState(false);

  const showVideo = Boolean(videoSrc) && !reduceMotion;

  return (
    <section className="relative flex min-h-[640px] h-[100svh] items-end overflow-hidden bg-black">
      <Image
        src={posterSrc}
        alt={posterAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {showVideo && (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          onPlaying={() => setIsPlaying(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ${
            isPlaying ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src={videoSrc ?? undefined} type="video/mp4" />
        </video>
      )}

      {/* Keeps white type legible over bright fairways and sky. */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />

      <div className="relative w-full px-6 pb-20 lg:px-12 lg:pb-28">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm uppercase tracking-[0.2em] text-white/70">
            {eyebrow}
          </p>
          <h1 className="mt-4 max-w-[16ch] font-display text-5xl leading-[0.98] tracking-[-0.02em] text-white sm:text-6xl lg:text-[min(6.6vw,6.5rem)]">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80">{intro}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={primaryCta.href}
              className="inline-block bg-white px-9 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-black transition-colors duration-300 hover:bg-neutral-200"
            >
              {primaryCta.label}
            </Link>
            {secondaryCta && (
              <a
                href={secondaryCta.href}
                className="inline-block border border-white/40 px-9 py-4 text-[11px] font-medium uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:border-white"
              >
                {secondaryCta.label}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
