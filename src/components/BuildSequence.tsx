"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import type { MotionValue } from "framer-motion";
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
 * Opacity is driven by motion values, not React state. Calling setState on
 * every scroll event re-renders the whole section sixty times a second and is
 * the usual reason a scroll-pinned component stutters; useTransform writes to
 * style directly and never touches the render path. The one piece of state
 * here is the stage index, which changes eight times in the whole section.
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

  // Stage index only — eight changes across the section, so the re-renders
  // are free. Everything continuous is a motion value.
  const [index, setIndex] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.min(Math.floor(Math.min(Math.max(p, 0), 1) * last), last);
    setIndex((prev) => (prev === next ? prev : next));
  });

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
            <StageLayer key={stage.file} progress={scrollYProgress} i={i} last={last}>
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
            </StageLayer>
          );
        })}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />

        {/* The stage name, cross-faded on the same progress as the picture. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 px-6 pb-16 lg:px-12 lg:pb-20">
          <div className="relative h-[4.5rem] sm:h-24">
            {STAGES.map((stage, i) => {
              if (Math.abs(i - index) > 1) return null;
              return (
                <LabelLayer key={`label-${stage.file}`} progress={scrollYProgress} i={i} last={last}>
                  <p className="font-display text-3xl uppercase tracking-[0.04em] text-white sm:text-5xl">
                    {stage.label}
                  </p>
                  <p className="mt-2 text-sm text-white/60 sm:text-base">{stage.caption}</p>
                </LabelLayer>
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

/**
 * One layer of the stack. It fades in over the stage before it and then stays
 * opaque, rather than fading back out as the next arrives.
 *
 * That detail matters more than it sounds. Two layers crossing at 50% opacity
 * each do not composite to either image — over black they make something
 * darker than both, so a true cross-fade dips in brightness at every
 * transition and the whole sequence pulses. Holding each layer at full
 * opacity and painting the next one over it means the only thing changing is
 * the top layer, and the picture never darkens.
 */
function StageLayer({
  progress, i, last, children,
}: {
  progress: MotionValue<number>;
  i: number;
  last: number;
  children: React.ReactNode;
}) {
  // Stage 0 is the floor of the stack and is always opaque.
  const opacity = useTransform(progress, [(i - 1) / last, i / last], i === 0 ? [1, 1] : [0, 1], {
    clamp: true,
  });
  return (
    <motion.div className="absolute inset-0" style={{ opacity }}>
      {children}
    </motion.div>
  );
}

/** Labels do cross-fade: they are text on transparency, so nothing darkens. */
function LabelLayer({
  progress, i, last, children,
}: {
  progress: MotionValue<number>;
  i: number;
  last: number;
  children: React.ReactNode;
}) {
  const opacity = useTransform(
    progress,
    [(i - 0.7) / last, i / last, (i + 0.7) / last],
    [0, 1, 0],
    { clamp: true },
  );
  return (
    <motion.div className="absolute inset-0" style={{ opacity }}>
      {children}
    </motion.div>
  );
}
