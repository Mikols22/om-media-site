"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { getAssetUrl } from "@/lib/assets";

/**
 * The home page's pinned sequence: one lot, photographed from one position,
 * becoming a house.
 *
 * It replaces a 96-frame canvas scrub that shipped about 33MB of JPEGs. This
 * carries eight stages at roughly 3.8MB, because the camera never moves —
 * every stage is the same aerial, so fading one stage in over the next does
 * the work ninety-six frames were doing, without decoding per scroll event.
 *
 * HOW THE OPACITY IS DRIVEN, AND WHY IT HAS CHANGED TWICE
 *
 * 1. First version: useTransform with keyframe ARRAYS bound to motion.div
 *    style. It threw "Offsets must be monotonically non-decreasing" on
 *    hydration and took the home page down, because stage zero's transform had
 *    an input range starting below zero and an output range of [1, 1] — two
 *    identical keyframes — which framer turned into a WAAPI animation the
 *    browser rejected.
 *
 * 2. Second version: React state, set from useMotionValueEvent. It could not
 *    crash, and it was slow in exactly the way you would expect — a re-render
 *    of eight next/image components on every scroll frame. Oscar's family
 *    called it laggy, and they were right.
 *
 * 3. This version: back to motion values, but with FUNCTION transforms rather
 *    than keyframe arrays. A function transform computes one number; it never
 *    builds a keyframe list, so the offsets bug cannot recur. Stage zero gets
 *    no transform at all — it is the base layer, rendered outside the map —
 *    which is the other half of what broke the first version. Framer writes
 *    opacity straight to the DOM, so React renders once and never again
 *    while scrolling.
 *
 * The spring is not decoration. Scroll-linked MotionValues fed into a `style`
 * prop don't update the DOM in this app (same finding as HeroHeadlineReveal:
 * live as children, frozen as a style — some framer-motion/React 19/Turbopack
 * interaction). Routing through useSpring is the proven workaround, and it is
 * also what turns a wheel's discrete steps into continuous travel. Two birds.
 *
 * Every stage is mounted for the life of the section. Conditional mounting is
 * what forced React state in version 2, and it also meant each stage decoded
 * at the moment it was first revealed — a hitch per transition. Mounted
 * together inside the sticky container, all eight begin loading as the section
 * approaches and are decoded before any of them is seen.
 *
 * Stages ramp in and hold; they never cross-fade. Two layers at half opacity
 * composite darker than either image, so a true cross-fade makes the sequence
 * pulse at every transition. Holding each layer opaque and painting the next
 * over it means only the top layer is ever in motion.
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

const LAST = STAGES.length - 1;

const REMOTE_PREFIX = "home/build-sequence";
const src = (stage: Stage) =>
  getAssetUrl(`${REMOTE_PREFIX}/${stage.file}`, `/images/build-sequence/${stage.file}`);

// Scroll height per stage. Enough that a stage holds long enough to read, not
// so much that the section becomes a chore to get past.
const VH_PER_STAGE = 55;

// How much of a stage's travel the label cross-fade spans.
const LABEL_WINDOW = 0.7;

const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

/**
 * A stage painted over the ones beneath it. Only used for stages 1..n: stage
 * zero is the base layer and deliberately has no transform (see the note on
 * version 1 above).
 */
function StageLayer({
  stage,
  index,
  position,
}: {
  stage: Stage;
  index: number;
  position: MotionValue<number>;
}) {
  const opacity = useTransform(position, (p) => clamp01(p - (index - 1)));

  return (
    <motion.div
      className="absolute inset-0"
      style={{ opacity, willChange: "opacity" }}
    >
      <StageMedia stage={stage} index={index} />
    </motion.div>
  );
}

function StageMedia({ stage, index }: { stage: Stage; index: number }) {
  if (stage.kind === "video") {
    return (
      <video
        className="h-full w-full object-cover"
        src={src(stage)}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
    );
  }
  return (
    <Image
      src={src(stage)}
      alt={`${stage.label} — ${stage.caption}`}
      fill
      // The first two carry the section's opening frame. The rest are lazy,
      // but they all sit in the sticky container together, so they begin
      // loading as one when the section comes into view rather than one at a
      // time as each is revealed.
      priority={index <= 1}
      sizes="100vw"
      className="object-cover"
    />
  );
}

/** Labels do cross-fade: text on transparency has no darkening problem. */
function StageLabel({
  stage,
  index,
  position,
}: {
  stage: Stage;
  index: number;
  position: MotionValue<number>;
}) {
  const opacity = useTransform(position, (p) =>
    clamp01(1 - Math.abs(p - index) / LABEL_WINDOW),
  );

  return (
    <motion.div
      className="absolute inset-0"
      style={{ opacity, willChange: "opacity" }}
    >
      <p className="font-display text-3xl uppercase tracking-[0.04em] text-white sm:text-5xl">
        {stage.label}
      </p>
      <p className="mt-2 text-sm text-white/60 sm:text-base">{stage.caption}</p>
    </motion.div>
  );
}

/** One tick of the build meter, filling on the same ramp as its stage. */
function ProgressTick({
  index,
  position,
}: {
  index: number;
  position: MotionValue<number>;
}) {
  const scaleY = useTransform(position, (p) =>
    index === 0 ? 3 : 1 + 2 * clamp01(p - (index - 1)),
  );

  return (
    <motion.span
      className="h-px flex-1 origin-bottom bg-white/15"
      style={{ scaleY, willChange: "transform" }}
    />
  );
}

export default function BuildSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Stiff enough that it tracks the wheel rather than trailing it, soft
  // enough to turn discrete scroll deltas into continuous travel.
  const smoothed = useSpring(scrollYProgress, {
    stiffness: 420,
    damping: 46,
    mass: 0.28,
  });

  // Where we are in the build, in stages: 0 at the lot, LAST at the house.
  const position = useTransform(smoothed, (p) => clamp01(p) * LAST);

  const base = STAGES[0]!;

  return (
    <section
      ref={containerRef}
      className="relative bg-black"
      style={{ height: `${STAGES.length * VH_PER_STAGE}vh` }}
      aria-label="One lot, photographed from one position, becoming a house"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* The base layer: always fully opaque, never animated. */}
        <div className="absolute inset-0">
          <StageMedia stage={base} index={0} />
        </div>

        {STAGES.slice(1).map((stage, i) => (
          <StageLayer
            key={stage.file}
            stage={stage}
            index={i + 1}
            position={position}
          />
        ))}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 px-6 pb-16 lg:px-12 lg:pb-20">
          <div className="relative h-[4.5rem] sm:h-24">
            {STAGES.map((stage, i) => (
              <StageLabel
                key={`label-${stage.file}`}
                stage={stage}
                index={i}
                position={position}
              />
            ))}
          </div>

          {/* Where you are in the build. */}
          <div className="mt-6 flex items-end gap-2">
            {STAGES.map((stage, i) => (
              <ProgressTick key={`tick-${stage.file}`} index={i} position={position} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
