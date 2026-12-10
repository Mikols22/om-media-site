"use client";

import Image from "next/image";
import type { Reel } from "@/content/reels";

/**
 * One vertical reel. Presentational: play state is owned by the parent, so a
 * grid can guarantee only one player is mounted at a time.
 *
 * The thumbnail prefers reel.poster — a real 9:16 still. Without one it falls
 * back to maxresdefault centre-cropped: YouTube builds a Short's 16:9
 * thumbnail as a zoomed crop rather than a letterbox, so cropping back
 * reframes the subject, but only ~405px of its width survives, which is
 * visibly soft on a card twice that wide. oardefault (the true vertical
 * frame) isn't generated for every Short, so it can't be relied on either.
 */
export default function ReelCard({
  reel,
  isPlaying,
  onPlay,
  priority = false,
  sizes = "(max-width: 1024px) 70vw, 30vw",
}: {
  reel: Reel;
  isPlaying: boolean;
  onPlay: () => void;
  priority?: boolean;
  sizes?: string;
}) {
  return (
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
          onClick={onPlay}
          aria-label={`Play reel: ${reel.title}`}
          className="group absolute inset-0 h-full w-full"
        >
          <Image
            src={
              reel.poster ??
              `https://i.ytimg.com/vi/${reel.id}/maxresdefault.jpg`
            }
            alt={reel.title}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-colors duration-300 group-hover:from-black/40" />
          <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-black/30 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
            <span className="ml-1 block h-0 w-0 border-y-[8px] border-l-[13px] border-y-transparent border-l-white" />
          </span>
        </button>
      )}
    </div>
  );
}
