"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { getAssetUrl } from "@/lib/assets";
import { useIsTouchDevice } from "@/lib/useIsTouchDevice";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/**
 * The home page's pinned sequence: one lot becoming a house, scrubbed by
 * scroll.
 *
 * WHAT THIS USED TO BE, AND WHY IT CHANGED
 *
 * Seven stills that ramped in and held, with a timelapse clip only at the
 * end. Oscar's note on seeing it live: the workers moving in that last clip
 * are the thing worth watching, and the stills in front of it are a
 * slideshow standing between the visitor and the good part. He was right —
 * the motion was the payoff and it was sitting at the back.
 *
 * It is now the timelapse the whole way, and the scroll is the playhead.
 *
 * THE FOOTAGE
 *
 * Three 5-second 4K clips in sticky-scroll/ that together cover the whole
 * build, stitched end to end:
 *
 *   shot 1-land-clearing.mp4   overgrown hillside, cut and benched, excavated
 *   framing.mp4                foundation poured, deck, framing going up
 *   Final.mp4                  framing, cladding, the finished house
 *
 * Clips two and three share one locked-off camera and overlap at framing, so
 * they join invisibly. Clip one is a wider drone position — there is a cut
 * between it and clip two, which is honest: it is eighteen months of build,
 * not one continuous take.
 *
 * WHY A VIDEO AND NOT A FRAME SEQUENCE
 *
 * A canvas frame sequence is the usual way to scrub, and it is what this
 * component originally shipped (96 frames, 33MB) before it was replaced for
 * weight. Measured again on this footage: 182 webp frames at 1600px came to
 * 30MB, and all-intra h264 to 30MB at crf 24 or 18MB at crf 28. Drone
 * timelapse over dense foliage is expensive to keyframe — every leaf moves.
 *
 * What makes it affordable is that a scrubbed timelapse does not need 24fps:
 * each frame is already a large jump in time, so the eye reads 12fps as
 * continuous. At 12fps, 1600px, crf 30 and a 4-frame GOP the whole build is
 * 7.8MB in one request, a seek never decodes more than four frames, and the
 * 182 frames spread over ~440vh of scroll work out at roughly one frame per
 * 22px — dense enough that no scroll step skips one.
 *
 * SEEKING WITHOUT RE-RENDERING
 *
 * currentTime is set from a scroll MotionValue, coalesced to one seek per
 * animation frame, and skipped when the move is under a frame's worth. React
 * renders once and never again while scrolling — the same discipline the
 * previous version needed after driving opacity from React state cost a
 * re-render of eight images per scroll frame.
 *
 * The spring is required, not cosmetic: scroll-linked MotionValues fed into a
 * style prop don't update the DOM in this app (see HeroHeadlineReveal), and it
 * is also what turns discrete wheel deltas into continuous travel.
 *
 * TOUCH AND REDUCED MOTION
 *
 * Scrubbing video decode-per-frame on a phone is the definition of jank, and
 * reduced motion should not be handed a scroll-jacked film at all. Touch gets
 * the timelapse looping on its own; reduced motion gets it with controls, to
 * play or not as they choose. Both keep the footage — it is the story.
 */

const SRC = getAssetUrl(
  "home/build-sequence/build-timelapse.mp4",
  "/videos/build-timelapse.mp4",
);
// Frame one of the timelapse, already in the bucket from the stills version.
const POSTER = getAssetUrl(
  "home/build-sequence/01-lot.webp",
  "/images/build-sequence/01-lot.webp",
);

/**
 * Where each caption sits in the film, as a fraction of its length. Read off
 * a contact sheet of the encoded file rather than guessed: 0.78 is the frame
 * where white cladding is going on over bare framing, which is the single
 * best image in the whole sequence.
 */
type Beat = { at: number; label: string; caption: string };

const BEATS: Beat[] = [
  { at: 0.0, label: "The lot", caption: "Before anything" },
  { at: 0.16, label: "Clearing", caption: "Making room" },
  { at: 0.3, label: "Excavation", caption: "Down to grade" },
  { at: 0.4, label: "Foundation", caption: "The first permanent thing" },
  { at: 0.52, label: "Framing", caption: "Rooms you can walk through" },
  { at: 0.66, label: "Topped out", caption: "Every floor in place" },
  { at: 0.78, label: "Enclosure", caption: "Closed to the weather" },
  { at: 0.92, label: "Finished", caption: "Eighteen months, one position" },
];

// Scroll height. The film is 15s at 12fps; this gives roughly one frame per
// 22px of scroll, so no wheel step skips a frame.
const SECTION_VH = 440;

// Don't seek for a move smaller than one frame of a 12fps film.
const FRAME = 1 / 12;

// How far either side of its mark a caption is still readable.
const LABEL_WINDOW = 0.09;

const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

function BeatLabel({ beat, progress }: { beat: Beat; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, (p) =>
    clamp01(1 - Math.abs(p - beat.at) / LABEL_WINDOW),
  );

  return (
    <motion.div
      className="absolute inset-0"
      style={{ opacity, willChange: "opacity" }}
    >
      <p className="font-display text-3xl uppercase tracking-[0.04em] text-white sm:text-5xl">
        {beat.label}
      </p>
      <p className="mt-2 text-sm text-white/60 sm:text-base">{beat.caption}</p>
    </motion.div>
  );
}

function Tick({ beat, progress }: { beat: Beat; progress: MotionValue<number> }) {
  const scaleY = useTransform(progress, (p) => (p >= beat.at ? 3 : 1));
  return (
    <motion.span
      className="h-px flex-1 origin-bottom bg-white/15"
      style={{ scaleY, willChange: "transform" }}
    />
  );
}

function ScrubbedBuild() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const queued = useRef<number | null>(null);
  const frame = useRef(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 420,
    damping: 46,
    mass: 0.28,
  });

  // One seek per animation frame at most, and none at all for a move smaller
  // than a frame of footage. Seeks are the expensive thing here; everything
  // else in this component is free.
  useMotionValueEvent(progress, "change", (p) => {
    queued.current = clamp01(p);
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const video = videoRef.current;
      const target = queued.current;
      if (!video || target == null) return;
      const duration = video.duration;
      if (!duration || Number.isNaN(duration)) return;
      const t = target * duration;
      if (Math.abs(t - video.currentTime) > FRAME) video.currentTime = t;
    });
  });

  useEffect(() => () => {
    if (frame.current) cancelAnimationFrame(frame.current);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative bg-black"
      style={{ height: `${SECTION_VH}vh` }}
      aria-label="One lot becoming a house: an eighteen-month build in timelapse"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={SRC}
          poster={POSTER}
          muted
          playsInline
          preload="auto"
          // Not autoPlay: scroll is the playhead.
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 px-6 pb-16 lg:px-12 lg:pb-20">
          <div className="relative h-[4.5rem] sm:h-24">
            {BEATS.map((beat) => (
              <BeatLabel key={beat.label} beat={beat} progress={progress} />
            ))}
          </div>

          <div className="mt-6 flex items-end gap-2">
            {BEATS.map((beat) => (
              <Tick key={`tick-${beat.label}`} beat={beat} progress={progress} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Touch plays it; reduced motion is offered it. Neither is scrubbed. */
function PlainBuild({ controls }: { controls: boolean }) {
  return (
    <section
      className="relative bg-black"
      aria-label="One lot becoming a house: an eighteen-month build in timelapse"
    >
      <div className="relative aspect-video w-full overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={SRC}
          poster={POSTER}
          muted
          playsInline
          controls={controls}
          autoPlay={!controls}
          loop={!controls}
          preload="metadata"
        />
      </div>
      <div className="px-6 py-10 lg:px-12">
        <p className="font-display text-3xl uppercase tracking-[0.04em] text-white sm:text-5xl">
          Lot to finished
        </p>
        <p className="mt-2 text-sm text-white/60 sm:text-base">
          Eighteen months, one position
        </p>
      </div>
    </section>
  );
}

export default function BuildSequence() {
  const isTouchDevice = useIsTouchDevice();
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) return <PlainBuild controls />;
  if (isTouchDevice) return <PlainBuild controls={false} />;
  return <ScrubbedBuild />;
}
