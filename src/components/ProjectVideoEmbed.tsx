"use client";

import { useState } from "react";
import type { ProjectVideo } from "@/content/projects/types";

/**
 * Click-to-load embed for a project film. Same facade approach as BlogVideo —
 * no player on page load — but handles Cloudflare Stream as well as YouTube,
 * because HDPhotoHub hosts property videos on Stream.
 */
export default function ProjectVideoEmbed({ video }: { video: ProjectVideo }) {
  const [playing, setPlaying] = useState(false);
  const portrait = video.orientation === "portrait";
  const frame = portrait ? "aspect-[9/16] max-w-sm" : "aspect-video w-full";

  const src = video.streamUid
    ? `https://iframe.videodelivery.net/${video.streamUid}?autoplay=true`
    : `https://www.youtube-nocookie.com/embed/${video.youTubeId}?autoplay=1&rel=0`;

  if (!video.streamUid && !video.youTubeId) return null;

  return (
    <div className={`relative overflow-hidden bg-neutral-950 ${frame}`}>
      {playing ? (
        <iframe
          src={src}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play: ${video.title}`}
          className="group absolute inset-0 flex h-full w-full items-center justify-center"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/40 transition-colors duration-300 group-hover:border-white group-hover:bg-white/10">
            <span className="ml-1 border-y-[10px] border-l-[16px] border-y-transparent border-l-white" />
          </span>
          <span className="absolute bottom-6 left-6 right-6 text-left text-sm uppercase tracking-[0.2em] text-neutral-400">
            {video.title}
          </span>
        </button>
      )}
    </div>
  );
}
