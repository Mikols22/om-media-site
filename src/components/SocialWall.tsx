"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { reelPoster, reels, type Reel } from "@/content/reels";
import { useIsTouchDevice } from "@/lib/useIsTouchDevice";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

/**
 * The home page's social section: a wall of vertical reels drifting past.
 *
 * The reels, the cards and the poster fallback already existed — they were
 * just on /services/social-media-management, a page a visitor reaches only by
 * going looking for it. Social is a thing OM Media sells and the home page
 * said nothing about it.
 *
 * WHY A DRIFT AND NOT A PIN
 *
 * The home page already pins three times (hero, build sequence, portfolio). A
 * fourth would be the same trick again, and the feedback that prompted this
 * section was that the scrolling felt heavy. A drift reads as "social" on
 * sight — a feed moving past — and costs nothing but a transform.
 *
 * Opposing directions, because two rows travelling together read as one
 * sliding block; travelling against each other they read as a volume of
 * content.
 *
 * HOW THE LOOP WORKS
 *
 * Each row holds COPIES sets of the reels end to end and translates by
 * exactly one set's width (100 / COPIES percent). A percentage translate is
 * relative to the element's own width, so one set is 25% at four copies, and
 * the row looks continuous because what leaves on one side is identical to
 * what is still waiting on the other. Four copies also means three sets'
 * width is always spanning the viewport, which covers a wide display.
 *
 * The spring is required, not cosmetic: scroll-linked MotionValues fed into a
 * `style` prop don't update the DOM in this app (see HeroHeadlineReveal and
 * BuildSequence for the same finding), and useSpring is the known workaround.
 * It also keeps the drift continuous between discrete wheel deltas.
 *
 * TOUCH AND REDUCED MOTION
 *
 * Touch gets a row you swipe yourself, the pattern ReelGrid already uses. A
 * scroll-linked transform on touch scrolling is the sort of thing that reads
 * as jank, which is the same reasoning that keeps Lenis and the pins off
 * touch. Reduced motion gets a still grid.
 *
 * Cards link to the social page rather than playing in place. An iframe inside
 * a row that is being translated is a fight, and the page they land on plays
 * all four properly.
 */

const COPIES = 4;
const SHIFT = 100 / COPIES; // one set, as a percentage of the row's own width

const SOCIAL_HREF = "/services/social-media-management";

const EYEBROW = "Social media management";
const HEADLINE = "You do great work. Your feed should show it.";
const BODY =
  "Most businesses we meet are not short of good work — they are short of anyone seeing it. We shoot it, cut it and run the feed, so the work keeps earning after the job is finished.";

const TILE =
  "group relative block aspect-[9/16] w-[46vw] shrink-0 overflow-hidden rounded-sm bg-neutral-950 sm:w-[30vw] lg:w-[15vw] lg:min-w-[190px]";

/**
 * One poster card. Presentational; the row owns the motion.
 *
 * `decorative` renders a div rather than a link. The loop repeats the same
 * four reels four times in each of two rows, and if every copy were a link
 * the section would carry thirty-two links to one page — a screen reader
 * reading the same four captions eight times, and a pile of duplicate
 * internal links. Exactly one set is real; the rest are wallpaper, hidden
 * from assistive tech and out of the tab order.
 */
function ReelTile({
  reel,
  priority = false,
  decorative = false,
}: {
  reel: Reel;
  priority?: boolean;
  decorative?: boolean;
}) {
  const inner = (
    <>
      <Image
        src={reelPoster(reel)}
        alt={decorative ? "" : reel.title}
        fill
        priority={priority}
        sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 15vw"
        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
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

  if (decorative) {
    return (
      <div aria-hidden className={TILE}>
        {inner}
      </div>
    );
  }

  return (
    <Link
      href={SOCIAL_HREF}
      aria-label={`Social media management — ${reel.caption}`}
      className={TILE}
    >
      {inner}
    </Link>
  );
}

/**
 * A row of reels, repeated COPIES times and translated by one set.
 *
 * `linkFirstSet` belongs to one row only. Both rows show the same four reels,
 * so the real links live in the first row and the second is wallpaper.
 */
function DriftRow({
  x,
  offset = 0,
  linkFirstSet = false,
}: {
  x: MotionValue<string>;
  /** Rotates the order so the two rows aren't the same picture twice. */
  offset?: number;
  linkFirstSet?: boolean;
}) {
  const ordered = [...reels.slice(offset), ...reels.slice(0, offset)];
  const cards = Array.from({ length: COPIES }, () => ordered).flat();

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
            priority={linkFirstSet && i < 3}
            decorative={!(linkFirstSet && i < ordered.length)}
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

/** Touch, and reduced motion: a row you move yourself, or none at all. */
function StaticWall({ swipeable }: { swipeable: boolean }) {
  return (
    <Shell>
      <div
        className={
          swipeable
            ? "flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            : "flex flex-wrap justify-center gap-3 px-6"
        }
      >
        {reels.map((reel, i) => (
          <div key={reel.id} className={swipeable ? "snap-center" : undefined}>
            <ReelTile reel={reel} priority={i < 2} />
          </div>
        ))}
      </div>

      <div className="mt-16">
        <Copy />
      </div>
    </Shell>
  );
}

function DriftingWall() {
  const containerRef = useRef<HTMLDivElement>(null);
  // Runs the whole time the section is anywhere in view, so the drift is
  // already moving when it arrives rather than starting from a standstill.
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

  return (
    <Shell>
      <div ref={containerRef} className="flex flex-col gap-3 lg:gap-4">
        <DriftRow x={leftward} linkFirstSet />
        <DriftRow x={rightward} offset={2} />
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

  if (prefersReducedMotion) return <StaticWall swipeable={false} />;
  if (isTouchDevice) return <StaticWall swipeable />;
  return <DriftingWall />;
}
