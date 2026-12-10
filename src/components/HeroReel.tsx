"use client";

import { useState } from "react";
import ReelCard from "@/components/ReelCard";
import type { Reel } from "@/content/reels";

/** A single reel for a service hero. Owns its own play state. */
export default function HeroReel({ reel }: { reel: Reel }) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <figure className="mx-auto w-full max-w-[300px] lg:mx-0 lg:ml-auto lg:max-w-[340px]">
      <ReelCard
        reel={reel}
        isPlaying={isPlaying}
        onPlay={() => setIsPlaying(true)}
        priority
        sizes="(max-width: 1024px) 300px, 340px"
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
}
