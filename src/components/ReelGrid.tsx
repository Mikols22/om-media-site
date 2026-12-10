"use client";

import Image from "next/image";
import { useState } from "react";
import type { Reel } from "@/content/reels";

/**
 * Vertical reels that play in place. The YouTube iframe only mounts for the
 * card that was clicked, so a page with four reels doesn't load four players
 * — and nobody gets sent to YouTube to watch the work.
 */
export default function ReelGrid({ reels }: { reels: Reel[] }) {
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden">
      {reels.map((reel) => {
        const isPlaying = playingId === reel.id;

        return (
          <figure key={reel.id} className="w-[70%] shrink-0 snap-center lg:w-auto">
            <div className="relative aspect-[9/16] w-full overflow-hidden bg-neutral-950">
              {isPlaying ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${reel.id}?autoplay=1&rel=0&playsinline=1&loop=1&playlist=${reel.id}`}
                  title={reel.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlayingId(reel.id)}
                  aria-label={`Play reel: ${reel.title}`}
                  className="group absolute inset-0 h-full w-full"
                >
                  <Image
                    src={`https://i.ytimg.com/vi/${reel.id}/maxresdefault.jpg`}
                    alt={reel.title}
                    fill
                    sizes="(max-width: 1024px) 70vw, 22vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-colors duration-300 group-hover:from-black/40" />
                  <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-black/30 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                    <span className="ml-1 block h-0 w-0 border-y-[8px] border-l-[13px] border-y-transparent border-l-white" />
                  </span>
                </button>
              )}
            </div>

            <figcaption className="mt-4">
              <p className="text-[15px] font-medium leading-snug text-white">
                {reel.caption}
              </p>
              {reel.client && (
                <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-neutral-500">
                  {reel.client}
                </p>
              )}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
