"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { getAssetUrl } from "@/lib/assets";

/**
 * The home page's pinned sequence: one lot, photographed from one position,
 * becoming a house.
 *
 * It replaces a 96-frame canvas scrub that shipped about 33MB of JPEGs. This
 * carries eight stages at roughly 3.8MB, because the camera never moves —
 * every stage is the same aerial, so cross-fading one stage into the next
 * does the work that ninety-six frames were doing before, and does it without
 * decoding anything per scroll event.
 *
 * Cross-fade rather than hard cut: the two stages either side of the scroll
 * position are both mounted and their opacity is driven by the progress
 * between them, so the structure appears to grow out of the ground instead of
 * snapping between states.
 *
 * The last stage is video. Everything before it is a photograph of a moment
 * that has passed; the finished house is the one that still exists, so it is
 * the one that moves. It is mounted three stages early so it has buffered by
 * the time it is seen — mounting it when it becomes visible means watching it
 * load.
 *
 * Opacity is plain inline style on plain divs, computed in render from a
 * rounded scroll progress.
 *
 * The first version of this bound useTransform outputs to motion.div style,
 * which is the better-performing shape and is what framer-motion is for. It
 * also threw "Offsets must be monotonically non-decreasing" on hydration and
 * took the home page down, because stage zero's transform had an input range
 * starting below zero and an output range of [1, 1] — two identical
 * keyframes — which framer turned into an animation the browser rejected.
 *
 * Rounding progress to three decimals bounds the re-renders: the section
 * re-renders when the number changes, not on every scroll event, and eight
 * stacked divs are cheap to re-render. If this needs to get smoother later,
 * the way back to motion values is to give stage zero no transform at all
 * rather than a constant one.
 */
type Stage = {
  file: string;
  kind: "image" | "video";
  label: string;
  caption: string;
};

const STAGES: Stage[] = [
  { file: "01-lot.webp", kind: "image", label: "The lot", caption: "Before anything" },
  { file: "02-clearing.webp", kind: "image", label: "Clearing", caption: "Making room" },
  { file: "03-excavation.webp", kind: "image", label: "Excavation", caption: "Down to grade" },
  { file: "04-foundation.webp", kind: "image", label: "Foundation", caption: "The first permanent thing" },
  { file: "05-deck.webp", kind: "image", label: "Deck", caption: "A floor to stand on" },
  { file: "06-framing.webp", kind: "image", label: "Framing", caption: "Rooms you can walk through" },
  { file: "07-enclosure.webp", kind: "image", label: "Enclosure", caption: "Closed to the weather" },
  { file: "08-finished.mp4", kind: "video", label: "Finished", caption: "Eighteen months, one position" },
];

const REMOTE_PREFIX = "home/build-sequence";
const src = (stage: Stage) => getAssetUrl(`${REMOTE_PREFIX}/${stage.file}`, `/images/build-sequence/${stage.file}`);

// Scroll height per stage. Enough that a stage holds long enough to read, not
// so much that the section becomes a chore to get past.
const VH_PER_STAGE = 55;

export default function BuildSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const last = STAGES.length - 1;

  // Rounded, so this re-renders on meaningful movement rather than on every
  // scroll event.
  const [progress, setProgress] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.round(Math.min(Math.max(p, 0), 1) * 1000) / 1000;
    setProgress((prev) => (prev === next ? prev : next));
  });

  const position = progress * last;
  const index = Math.min(Math.floor(position), last);

  // Each stage fades in over the one before and then holds. Two layers at
  // half opacity composite darker than either image, so a true cross-fade
  // would make the sequence pulse at every transition; holding each layer
  // opaque and painting the next over it means only the top layer changes.
  const stageOpacity = (i: number) => {
    if (i === 0) return 1;
    return Math.min(Math.max(position - (i - 1), 0), 1);
  };

  // Labels do cross-fade: text on transparency has no darkening problem.
  const labelOpacity = (i: number) => Math.min(Math.max(1 - Math.abs(position - i) / 0.7, 0), 1);

  return (
    <section
      ref={containerRef}
      className="relative bg-black"
      style={{ height: `${STAGES.length * VH_PER_STAGE}vh` }}
      aria-label="One lot, photographed from one position, becoming a house"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {STAGES.map((stage, i) => {
          // Mounted when it is in play: the two stages either side of the
          // scroll position, and the closing video from three stages out so
          // it has time to buffer.
          // Stages stack: everything up to the current one stays mounted and
          // opaque underneath, and the next one fades in over the top. The
          // closing video mounts three stages early so it has buffered.
          const near = i <= index + 1 || (stage.kind === "video" && index >= last - 3);
          if (!near) return null;
          return (
            <div key={stage.file} className="absolute inset-0" style={{ opacity: stageOpacity(i) }}>
              {stage.kind === "video" ? (
                <video
                  className="h-full w-full object-cover"
                  src={src(stage)}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                />
              ) : (
                <Image
                  src={src(stage)}
                  alt={`${stage.label} — ${stage.caption}`}
                  fill
                  // The first stage is what a visitor scrolls into; the rest
                  // load as the section approaches.
                  priority={i === 0}
                  sizes="100vw"
                  className="object-cover"
                />
              )}
            </div>
          );
        })}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />

        {/* The stage name, cross-faded on the same progress as the picture. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 px-6 pb-16 lg:px-12 lg:pb-20">
          <div className="relative h-[4.5rem] sm:h-24">
            {STAGES.map((stage, i) => {
              if (Math.abs(i - index) > 1) return null;
              return (
                <div key={`label-${stage.file}`} className="absolute inset-0" style={{ opacity: labelOpacity(i) }}>
                  <p className="font-display text-3xl uppercase tracking-[0.04em] text-white sm:text-5xl">
                    {stage.label}
                  </p>
                  <p className="mt-2 text-sm text-white/60 sm:text-base">{stage.caption}</p>
                </div>
              );
            })}
          </div>

          {/* Where you are in the build. */}
          <div className="mt-6 flex gap-2">
            {STAGES.map((stage, i) => (
              <span
                key={stage.file}
                className="h-px flex-1 origin-left bg-white/15"
                style={{ transform: `scaleY(${i <= index ? 3 : 1})` }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
