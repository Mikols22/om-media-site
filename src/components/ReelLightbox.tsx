"use client";

import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import type { Reel } from "@/content/reels";

/**
 * A reel, played over the page.
 *
 * The home page wall is a wall of video thumbnails, and everyone's instinct on
 * seeing one is to click it. The two obvious ways to honour that are both
 * bad: linking every card to the social page means landing somewhere and
 * having to hunt for the reel you just clicked, and playing in place means
 * watching a video slide sideways, because the row it lives in is drifting.
 *
 * So it plays over the top instead, and the wall underneath keeps its one
 * link and its one job.
 *
 * Lenis is stopped while this is open. Without that, a wheel gesture over the
 * overlay scrolls the page behind it — the smooth scroller listens on the
 * window, so `overflow: hidden` on the body does not hold it. It restarts on
 * close, including when the component unmounts mid-play. On touch there is no
 * Lenis instance and useLenis returns null, which the optional calls handle.
 *
 * Only one iframe is ever mounted, and only after a click: the wall shows
 * sixteen reels and mounting sixteen players would be absurd.
 */
export default function ReelLightbox({
  reel,
  onClose,
}: {
  reel: Reel | null;
  onClose: () => void;
}) {
  const lenis = useLenis();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  // Whatever was focused when this opened, so it can be handed back.
  const opener = useRef<HTMLElement | null>(null);

  const open = reel !== null;

  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement as HTMLElement | null;
    lenis?.stop();
    closeRef.current?.focus();
    return () => {
      lenis?.start();
      opener.current?.focus?.();
    };
  }, [open, lenis]);

  const onKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      // Keep focus inside: the panel holds the close button and the player,
      // and tabbing past them should come back round rather than land on the
      // wall behind, which is hidden from assistive tech anyway.
      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        "button, iframe, [href], [tabindex]:not([tabindex='-1'])",
      );
      if (!focusable || focusable.length === 0) return;
      const first = focusable[0]!;
      const last = focusable[focusable.length - 1]!;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    },
    [onClose],
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={reel.title}
          onKeyDown={onKeyDown}
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/92 p-4 backdrop-blur-sm"
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white/70"
          >
            <span className="sr-only">Close</span>
            <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4">
              <path
                d="M4 4l12 12M16 4L4 16"
                stroke="currentColor"
                strokeWidth="1.6"
                fill="none"
              />
            </svg>
          </button>

          <motion.div
            ref={panelRef}
            // The backdrop closes on click; the player must not.
            onClick={(event) => event.stopPropagation()}
            initial={{ scale: 0.96 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[9/16] h-[min(86vh,880px)] max-w-[94vw] overflow-hidden rounded-md bg-neutral-950"
          >
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${reel.id}?autoplay=1&rel=0&playsinline=1&loop=1&playlist=${reel.id}`}
              title={reel.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          </motion.div>

          <p className="absolute bottom-6 left-0 right-0 px-6 text-center text-[11px] uppercase tracking-[0.2em] text-white/45">
            {reel.client ? `${reel.caption} — ${reel.client}` : reel.caption}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
