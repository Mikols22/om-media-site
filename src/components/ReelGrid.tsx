"use client";

import { useState } from "react";
import ReelCard from "@/components/ReelCard";
import type { Reel } from "@/content/reels";

/**
 * Vertical reels that play in place. The YouTube iframe only mounts for the
 * card that was clicked, so a page with four reels doesn't load four players
 * — and nobody gets sent to YouTube to watch the work.
 */
export default function ReelGrid({ reels }: { reels: Reel[] }) {
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden">
      {reels.map((reel) => {
        const isPlaying = playingId === reel.id;

        return (
          <figure key={reel.id} className="w-[70%] shrink-0 snap-center lg:w-auto">
            <ReelCard
              reel={reel}
              isPlaying={isPlaying}
              onPlay={() => setPlayingId(reel.id)}
            />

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
