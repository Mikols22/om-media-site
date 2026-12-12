"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import ReelLightbox from "@/components/ReelLightbox";
import { reelPoster, wallReels, type Reel } from "@/content/reels";
import { useIsTouchDevice } from "@/lib/useIsTouchDevice";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/**
 * The home page's social section: a wall of vertical reels drifting past.
 *
 * WHY A DRIFT AND NOT A PIN
 *
 * The home page already pins twice (hero, build sequence) and sticks once
 * (portfolio). A fourth would be the same trick again, and the feedback that
 * prompted this section was that the scrolling felt heavy. A drift reads as
 * "social" on sight — a feed moving past — and costs nothing but a transform.
 *
 * Opposing directions, because two rows travelling together read as one
 * sliding block; travelling against each other they read as a volume of
 * content.
 *
 * REPETITION, WHICH IS WHAT THE FIRST VERSION GOT WRONG
 *
 * It shipped with four reels repeated four times across two rows, and the
 * repeat was visible inside a single screen — the same two captions twice
 * over, which makes a content business look like it has no content.
 *
 * The fix was more reels, not cleverer code. Sixteen now, pulled off the
 * channel, split eight to a row so the rows share nothing.
 *
 * Eight is not arbitrary. A card is 15vw wide, so the number visible at once
 * is roughly VW / (0.15·VW + gap) ≈ 6 at any screen size — the card scales
 * with the viewport, so this holds on a laptop and on a 4K display alike.
 * Eight unique per row therefore guarantees no repeat is ever on screen at
 * the same time as its original.
 *
 * HOW THE LOOP WORKS
 *
 * Each row holds COPIES sets end to end and translates by exactly one set
 * (100 / COPIES percent; a percentage translate is relative to the element's
 * own width). Two copies is enough: the content left spanning the viewport
 * after a full shift is one whole set, and a set is ~1.2 viewports wide at
 * any size, for the same reason eight cards is six on screen.
 *
 * The spring is required, not cosmetic: scroll-linked MotionValues fed into a
 * `style` prop don't update the DOM in this app (see HeroHeadlineReveal and
 * BuildSequence for the same finding), and it keeps the drift continuous
 * between discrete wheel deltas.
 *
 * CLICKING A CARD PLAYS IT
 *
 * These are video thumbnails, and a dead click on a video thumbnail is worse
 * than no affordance at all. The two obvious ways to honour the click are
 * both bad: linking all sixteen to the social page is sixteen identical links
 * and a visitor hunting for the reel they just clicked, and playing in place
 * means watching a video slide sideways. So it opens over the page instead
 * (ReelLightbox) and the wall keeps its single link in the copy beneath.
 *
 * Each reel appears twice per row — the loop needs the second set to be
 * seamless. Only the first set is in the tab order; the clones are marked
 * aria-hidden with tabIndex -1, so a mouse can click any card but a keyboard
 * walks the sixteen reels once rather than thirty-two times. A clone is a
 * div, not a button: focusable elements inside aria-hidden is an
 * accessibility fault, and it is the one this section shipped with first.
 *
 * TOUCH AND REDUCED MOTION
 *
 * Touch gets a row you swipe yourself, the pattern ReelGrid already uses: a
 * scroll-linked transform under touch scrolling is the sort of thing that
 * reads as jank, the same reasoning that keeps Lenis and the pins off touch.
 * Reduced motion gets a still grid.
 */

const PER_ROW = 8;
const COPIES = 2;
const SHIFT = 100 / COPIES; // one set, as a percentage of the row's own width

const SOCIAL_HREF = "/services/social-media-management";

const EYEBROW = "Social media management";
const HEADLINE = "You do great work. Your feed should show it.";
const BODY =
  "Most businesses we meet are not short of good work — they are short of anyone seeing it. We shoot it, cut it and run the feed, so the work keeps earning after the job is finished.";
// Named here rather than in the cards: the wall is decorative, so this is
// where the credits actually reach a reader or a search engine.
const CLIENTS =
  "Running feeds for Lauren Grosso Designs, Bare Root Designs, Color & Crown, Gemmi Construction, Addison Wolfe and Lakeside Custom Homes.";

const TILE =
  "group relative block aspect-[9/16] w-[46vw] shrink-0 cursor-pointer overflow-hidden rounded-sm bg-neutral-950 text-left sm:w-[30vw] lg:w-[15vw] lg:min-w-[190px]";

function ReelTile({
  reel,
  onOpen,
  priority = false,
  clone = false,
}: {
  reel: Reel;
  onOpen: (reel: Reel) => void;
  priority?: boolean;
  /** A duplicate drawn only to make the loop seamless. */
  clone?: boolean;
}) {
  const inner = (
    <>
      <Image
        src={reelPoster(reel)}
        alt=""
        fill
        priority={priority}
        sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 15vw"
        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-black/25 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
        <span className="ml-[3px] block h-0 w-0 border-y-[7px] border-l-[11px] border-y-transparent border-l-white" />
      </span>
      <span className="absolute inset-x-0 bottom-0 p-3">
        <span className="block text-[13px] font-medium leading-snug text-white">
          {reel.caption}
        </span>
        {reel.client && (
          <span className="mt-1 block text-[10px] uppercase tracking-[0.16em] text-white/50">
            {reel.client}
          </span>
        )}
      </span>
    </>
  );

  if (clone) {
    return (
      <div aria-hidden tabIndex={-1} onClick={() => onOpen(reel)} className={TILE}>
        {inner}
      </div>
    );
  }

  return (
    <button type="button" onClick={() => onOpen(reel)} className={TILE}>
      <span className="sr-only">{`Play reel: ${reel.title}`}</span>
      {inner}
    </button>
  );
}

function DriftRow({
  reels,
  x,
  onOpen,
  priority = false,
}: {
  reels: Reel[];
  x: MotionValue<string>;
  onOpen: (reel: Reel) => void;
  priority?: boolean;
}) {
  const cards = Array.from({ length: COPIES }, () => reels).flat();

  return (
    <div className="overflow-hidden">
      <motion.div
        style={{ x, willChange: "transform" }}
        className="flex w-max gap-3 lg:gap-4"
      >
        {cards.map((reel, i) => (
          <ReelTile
            key={`${reel.id}-${i}`}
            reel={reel}
            onOpen={onOpen}
            priority={priority && i < 3}
            clone={i >= reels.length}
          />
        ))}
      </motion.div>
    </div>
  );
}

function Copy() {
  return (
    <div className="mx-auto max-w-3xl px-6 text-center lg:px-12">
      <p className="text-[11px] uppercase tracking-[0.28em] text-white/40">
        {EYEBROW}
      </p>
      <h2 className="mt-5 font-display text-3xl leading-[1.05] tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl">
        {HEADLINE}
      </h2>
      <p className="mt-6 text-base font-light leading-relaxed text-white/65 sm:text-lg">
        {BODY}
      </p>
      <p className="mt-4 text-sm font-light leading-relaxed text-white/40">
        {CLIENTS}
      </p>
      <Link
        href={SOCIAL_HREF}
        className="mt-8 inline-block border-b border-white/30 pb-1 text-[11px] uppercase tracking-[0.28em] text-white transition-colors hover:border-white"
      >
        How we run a feed
      </Link>
    </div>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <section
      className="relative overflow-hidden bg-black py-24 lg:py-32"
      aria-label="Social media management"
    >
      {children}
    </section>
  );
}

function StaticWall({
  swipeable,
  onOpen,
}: {
  swipeable: boolean;
  onOpen: (reel: Reel) => void;
}) {
  return (
    <Shell>
      <div
        className={
          swipeable
            ? "flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            : "flex flex-wrap justify-center gap-3 px-6"
        }
      >
        {wallReels.map((reel, i) => (
          <div key={reel.id} className={swipeable ? "snap-center" : undefined}>
            <ReelTile reel={reel} onOpen={onOpen} priority={i < 2} />
          </div>
        ))}
      </div>

      <div className="mt-16">
        <Copy />
      </div>
    </Shell>
  );
}

function DriftingWall({ onOpen }: { onOpen: (reel: Reel) => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 380,
    damping: 50,
    mass: 0.3,
  });

  const leftward = useTransform(progress, (p) => `${-p * SHIFT}%`);
  const rightward = useTransform(progress, (p) => `${-SHIFT + p * SHIFT}%`);

  const topRow = wallReels.slice(0, PER_ROW);
  const bottomRow = wallReels.slice(PER_ROW, PER_ROW * 2);

  return (
    <Shell>
      <div ref={containerRef} className="flex flex-col gap-3 lg:gap-4">
        <DriftRow reels={topRow} x={leftward} onOpen={onOpen} priority />
        <DriftRow reels={bottomRow} x={rightward} onOpen={onOpen} />
      </div>

      <div className="mt-16 lg:mt-20">
        <Copy />
      </div>
    </Shell>
  );
}

export default function SocialWall() {
  const isTouchDevice = useIsTouchDevice();
  const prefersReducedMotion = usePrefersReducedMotion();
  // Which reel is playing. This is the only React state in the section, and
  // it changes on a click rather than on a scroll frame, so the drift is
  // untouched by it.
  const [playing, setPlaying] = useState<Reel | null>(null);

  const onOpen = useCallback((reel: Reel) => setPlaying(reel), []);
  const onClose = useCallback(() => setPlaying(null), []);

  const wall = prefersReducedMotion ? (
    <StaticWall swipeable={false} onOpen={onOpen} />
  ) : isTouchDevice ? (
    <StaticWall swipeable onOpen={onOpen} />
  ) : (
    <DriftingWall onOpen={onOpen} />
  );

  return (
    <>
      {wall}
      <ReelLightbox reel={playing} onClose={onClose} />
    </>
  );
}
