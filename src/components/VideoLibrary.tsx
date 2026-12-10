"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  videoLibrary,
  youTubeThumbnail,
  type LibraryVideo,
} from "@/content/videoLibrary";

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="11" stroke="currentColor" strokeWidth={1.25} />
      <path d="M10 8.5l6 3.5-6 3.5V8.5z" fill="currentColor" />
    </svg>
  );
}

function Player({ video, onClose }: { video: LibraryVideo; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 lg:p-10"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close video"
        className="absolute right-5 top-5 text-3xl leading-none text-white/70 transition-colors hover:text-white"
      >
        &times;
      </button>
      <div
        className="w-full max-w-5xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-video w-full overflow-hidden rounded-sm bg-neutral-900">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        </div>
        <p className="mt-4 text-sm text-neutral-300">{video.title}</p>
      </div>
    </div>
  );
}

export default function VideoLibrary({
  only,
  exclude = [],
  showFilters = true,
  initialCount = 12,
}: {
  /** Show only these categories. Omit for everything. */
  only?: string[];
  /** Categories to leave out — e.g. the podcast, which has its own page. */
  exclude?: string[];
  showFilters?: boolean;
  initialCount?: number;
}) {
  const [active, setActive] = useState<string>("All");
  const [expanded, setExpanded] = useState(false);
  const [playing, setPlaying] = useState<LibraryVideo | null>(null);

  const pool = useMemo(
    () =>
      videoLibrary.filter((v) => {
        if (only && !v.categories.some((c) => only.includes(c))) return false;
        if (v.categories.some((c) => exclude.includes(c))) return false;
        return true;
      }),
    [only, exclude],
  );

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    pool.forEach((v) => v.categories.forEach((c) => counts.set(c, (counts.get(c) ?? 0) + 1)));
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([c]) => c);
  }, [pool]);

  const filtered = useMemo(
    () => (active === "All" ? pool : pool.filter((v) => v.categories.includes(active))),
    [pool, active],
  );

  const visible = expanded ? filtered : filtered.slice(0, initialCount);
  const close = useCallback(() => setPlaying(null), []);

  if (pool.length === 0) return null;

  return (
    <>
      {showFilters && categories.length > 1 ? (
        <div className="mb-10 flex flex-wrap gap-2">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                setActive(c);
                setExpanded(false);
              }}
              className={`rounded-full border px-4 py-2 text-sm transition-colors duration-200 ${
                active === c
                  ? "border-white bg-white text-black"
                  : "border-white/20 text-neutral-300 hover:border-white/50 hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      ) : null}

      <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((video) => (
          <li key={video.id}>
            <button
              type="button"
              onClick={() => setPlaying(video)}
              className="group block w-full text-left"
            >
              <div className="relative aspect-video w-full overflow-hidden rounded-sm bg-neutral-900">
                <Image
                  src={youTubeThumbnail(video.id)}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <PlayIcon className="h-14 w-14 text-white" />
                </span>
              </div>
              <p className="mt-4 text-base leading-snug text-neutral-200 transition-colors duration-300 group-hover:text-white">
                {video.title}
              </p>
            </button>
          </li>
        ))}
      </ul>

      {filtered.length > visible.length ? (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="mt-12 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:border-white"
        >
          Show all {filtered.length}
        </button>
      ) : null}

      {playing ? <Player video={playing} onClose={close} /> : null}
    </>
  );
}
