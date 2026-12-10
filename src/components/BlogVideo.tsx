"use client";

import Image from "next/image";
import { useState } from "react";
import { youTubeThumbnail } from "@/content/videoLibrary";

/**
 * Thumbnail facade for an embedded episode — the YouTube iframe only mounts
 * once the reader clicks, so a post with a video doesn't pay for the player
 * on load.
 */
export default function BlogVideo({
  youTubeId,
  title,
}: {
  youTubeId: string;
  title: string;
}) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className="relative aspect-video w-full overflow-hidden bg-black">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youTubeId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play: ${title}`}
      className="group relative block aspect-video w-full overflow-hidden bg-neutral-950"
    >
      <Image
        src={youTubeThumbnail(youTubeId)}
        alt={title}
        fill
        sizes="(max-width: 1024px) 100vw, 768px"
        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />
      <span className="absolute inset-0 bg-black/30 transition-colors duration-300 group-hover:bg-black/20" />
      <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-black/40 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
        <span className="ml-1 block h-0 w-0 border-y-[9px] border-l-[15px] border-y-transparent border-l-white" />
      </span>
    </button>
  );
}
