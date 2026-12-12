"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef } from "react";
import { getAssetUrl } from "@/lib/assets";
import { useIsTouchDevice } from "@/lib/useIsTouchDevice";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/**
 * The homepage hero: the loop plays full-bleed behind the headline, which is
 * legible the moment the page paints and then dissolves word by word as the
 * visitor scrolls, uncovering the footage before the section releases.
 *
 * The reveal used to live in its own black section below the video, so the
 * first screen was a silent loop with no message on it. Same scroll treatment,
 * now carried on the hero itself.
 */

const HEADLINE = "Make your vision impossible to ignore";
const SUBLINE =
  "Strategic visuals. Creative storytelling. Content that moves your brand forward.";
const WORDS = HEADLINE.split(" ");

const ease = [0.22, 1, 0.36, 1] as const;

// --- Intro (time-based, runs once on mount) ---------------------------------
// Each word resolves out of a blur a beat after the one before it. Short
// enough that the full line is readable well inside the first second.
const INTRO_DELAY = 0.15;
const INTRO_STAGGER = 0.08;
// A word that closes a sentence is held a little longer before the next one
// arrives. "Breathe." then a pause then "We've got this." is the whole point
// of the line, and uniform stagger throws that pause away.
const SENTENCE_BEAT = 0.26;
function introDelayFor(index: number): number {
  let t = INTRO_DELAY;
  for (let i = 0; i < index; i += 1) {
    t += INTRO_STAGGER + (/[.!?]$/.test(WORDS[i] ?? "") ? SENTENCE_BEAT : 0);
  }
  return t;
}
const INTRO_DURATION = 0.7;
const SUBLINE_INTRO_DELAY =
  introDelayFor(WORDS.length - 1) + INTRO_DURATION * 0.6;

// --- Exit (scroll-scrubbed) --------------------------------------------------
// Nothing moves for the first slice of the pin, so a nudge of the wheel doesn't
// instantly start dissolving the headline.
const EXIT_HOLD = 0.12;
const WORD_STAGGER = 0.08; // progress between consecutive words starting out
const WORD_WINDOW = 0.18; // how much progress each word takes to leave
// Subline arrived last, so it goes first.
const SUBLINE_EXIT: [number, number] = [0.08, 0.32];
// Where the last word has fully cleared — past this the frame is just footage.
const EXIT_END = EXIT_HOLD + (WORDS.length - 1) * WORD_STAGGER + WORD_WINDOW;

// Scroll distance (vh) per word, so editing the copy doesn't throw off the
// pacing of the pin.
const VH_PER_WORD = 18;

function getWordExitRange(index: number): [number, number] {
  const start = EXIT_HOLD + index * WORD_STAGGER;
  return [start, start + WORD_WINDOW];
}

function Word({
  word,
  index,
  progress,
}: {
  word: string;
  index: number;
  progress: MotionValue<number>;
}) {
  const range = getWordExitRange(index);
  // Scroll drives the exit; the intro is a separate, time-based animation on
  // the wrapper. They have to be two elements — a MotionValue in `style` wins
  // over `animate` for the same property, so sharing one span would mean the
  // scroll values pinned the word at its initial state and the intro never
  // played. Nested, the blurs and opacities compose.
  const filter = useTransform(progress, range, ["blur(0px)", "blur(14px)"]);
  const opacity = useTransform(progress, range, [1, 0]);

  return (
    <motion.span
      className="inline-block"
      initial={{ opacity: 0, filter: "blur(14px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      transition={{
        duration: INTRO_DURATION,
        delay: introDelayFor(index),
        ease,
      }}
    >
      <motion.span style={{ filter, opacity }} className="inline-block">
        {word}
      </motion.span>
    </motion.span>
  );
}

function HeroVideo({ scale }: { scale?: MotionValue<number> }) {
  return (
    <motion.video
      autoPlay
      muted
      loop
      playsInline
      poster="/images/hero-poster.jpg"
      style={scale ? { scale } : undefined}
      className="absolute inset-0 h-full w-full object-cover"
    >
      <source
        src={getAssetUrl(
          "hero.mp4",
          "/videos/144-89th-st-wolstenhome-associates.mp4",
        )}
        type="video/mp4"
      />
    </motion.video>
  );
}

function Headline({ children }: { children: React.ReactNode }) {
  return (
    // Two lines by design. The previous headline was 24 characters and fitted
    // on one line at 6.6vw; this one is 37, and forcing it onto one line drops
    // the type to roughly 58px at 1440 — a longer, quieter headline, which is
    // the opposite of the brief. Capping the measure at 20ch breaks it after
    // "vision" and buys back the size: about 108px a line.
    <h1 className="max-w-[20ch] font-display text-4xl leading-[0.98] tracking-[-0.02em] text-white sm:text-5xl md:text-6xl lg:text-[min(7.4vw,7rem)]">
      {children}
    </h1>
  );
}

function PinnedHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  // Scroll-linked MotionValues fed straight into a `style` prop don't update
  // the DOM here (confirmed: the same value renders live when used as
  // children, but is frozen at its initial value as a style — reproducible
  // with a minimal repro, unclear if it's a framer-motion/React 19/Turbopack
  // interaction). Routing through useSpring first is a proven, reliable
  // workaround; a stiff spring keeps the added lag negligible.
  const progress = useSpring(scrollYProgress, {
    stiffness: 400,
    damping: 45,
    mass: 0.3,
  });

  const sublineOpacity = useTransform(progress, SUBLINE_EXIT, [1, 0]);
  const sublineY = useTransform(progress, SUBLINE_EXIT, [0, -24]);

  // The scrim buys contrast for white type over a bright interior, then lifts
  // once the type is gone so the footage reads at full strength.
  const scrimOpacity = useTransform(progress, [0, EXIT_END], [1, 0.2]);
  // A slow push on the frame as the hero releases.
  const videoScale = useTransform(progress, [0, 1], [1, 1.06]);
  // The cue retires as soon as the visitor takes the hint.
  const cueOpacity = useTransform(progress, [0, 0.06], [1, 0]);

  const pinHeight = 100 + WORDS.length * VH_PER_WORD;

  return (
    <div
      ref={containerRef}
      style={{ height: `${pinHeight}vh` }}
      className="relative bg-black"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        <HeroVideo scale={videoScale} />

        <motion.div
          style={{ opacity: scrimOpacity }}
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/60 to-black/80"
        />

        <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
          <Headline>
            {WORDS.map((word, index) => (
              <span key={`${word}-${index}`}>
                <Word word={word} index={index} progress={progress} />
                {index < WORDS.length - 1 && " "}
              </span>
            ))}
          </Headline>

          <motion.p
            style={{ opacity: sublineOpacity, y: sublineY }}
            className="mt-6 max-w-2xl text-lg font-light tracking-wide text-white/75 sm:mt-8 sm:text-xl md:text-2xl"
          >
            <motion.span
              className="inline-block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: INTRO_DURATION,
                delay: SUBLINE_INTRO_DELAY,
                ease,
              }}
            >
              {SUBLINE}
            </motion.span>
          </motion.p>
        </div>

        <motion.div
          style={{ opacity: cueOpacity }}
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-10 flex justify-center"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: SUBLINE_INTRO_DELAY + 0.4, ease }}
            className="text-[10px] font-light uppercase tracking-[0.35em] text-white/50"
          >
            Scroll
          </motion.span>
        </motion.div>
      </div>
    </div>
  );
}

/**
 * Touch devices skip the pin. A scroll-jacked, blur-scrubbing section is the
 * kind of effect that reads as janky on touch scrolling — the same reasoning
 * that already keeps Lenis off on touch (see SmoothScroll.tsx). The loop still
 * plays behind a headline that fades up once.
 */
function StaticHero({ stillOnly = false }: { stillOnly?: boolean }) {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      {stillOnly ? (
        // eslint-disable-next-line @next/next/no-img-element -- the loop's own poster frame, already sized and compressed; swapping in next/image here would re-fetch a second copy of the same asset
        <img
          src="/images/hero-poster.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <HeroVideo />
      )}

      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/60 to-black/80"
      />

      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={stillOnly ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
        >
          <Headline>{HEADLINE}</Headline>
        </motion.div>

        <motion.p
          className="mt-6 max-w-2xl text-lg font-light tracking-wide text-white/75 sm:mt-8 sm:text-xl md:text-2xl"
          initial={stillOnly ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.15 }}
        >
          {SUBLINE}
        </motion.p>
      </div>
    </section>
  );
}

export default function HeroHeadlineReveal() {
  const isTouchDevice = useIsTouchDevice();
  const prefersReducedMotion = usePrefersReducedMotion();

  // Reduced motion gets the poster frame rather than an autoplaying loop —
  // a full-bleed moving background is exactly what that setting asks us to
  // drop — and no entrance animation either.
  if (prefersReducedMotion) return <StaticHero stillOnly />;
  if (isTouchDevice) return <StaticHero />;
  return <PinnedHero />;
}
