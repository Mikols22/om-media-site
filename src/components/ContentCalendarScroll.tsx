"use client";

import { useScroll, useSpring, useMotionValueEvent } from "framer-motion";
import { useRef, useState, useSyncExternalStore } from "react";

/**
 * A month of posting, filling in as the reader scrolls.
 *
 * Illustrative, not a performance claim: it shows the posting cadence the
 * packages actually describe (one content day, 16 posts, 3–4 days a week),
 * so nothing here asserts a result we can't evidence.
 *
 * Two things this has to respect:
 * 1. The framer-motion bug in CLAUDE.md — a value derived from
 *    scrollYProgress silently freezes when fed to a `style` prop. Avoided
 *    entirely: the spring drives React state, never a style prop.
 * 2. Reduced-motion readers, who get the finished month immediately rather
 *    than an empty grid. That check is a useSyncExternalStore subscription,
 *    not an effect — setting state from an effect trips
 *    react-hooks/set-state-in-effect, and this gives a correct SSR value too.
 */

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    // Server can't know; assume motion is fine and correct after hydration.
    () => false,
  );
}

const DAYS = 28;
const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"];

type Slot = { day: number; kind: "shoot" | "reel" | "photo" | "carousel" | null };

// Day 1 is the content day; posting runs four days a week after it.
const POST_DAYS = [2, 3, 5, 7, 9, 10, 12, 14, 16, 17, 19, 21, 23, 24, 26, 28];
const KINDS = ["reel", "photo", "carousel", "reel"] as const;

const SCHEDULE: Slot[] = Array.from({ length: DAYS }, (_, index) => {
  const day = index + 1;
  if (day === 1) return { day, kind: "shoot" };
  const postIndex = POST_DAYS.indexOf(day);
  if (postIndex === -1) return { day, kind: null };
  return { day, kind: KINDS[postIndex % KINDS.length] };
});

const LABELS: Record<string, string> = {
  shoot: "Shoot",
  reel: "Reel",
  photo: "Photo",
  carousel: "Carousel",
};

export default function ContentCalendarScroll() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();
  const revealed = prefersReducedMotion ? DAYS : scrolled;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.9", "end 0.6"],
  });
  // Stiff spring — see the CLAUDE.md note. Also smooths the step changes.
  const progress = useSpring(scrollYProgress, {
    stiffness: 400,
    damping: 45,
    mass: 0.3,
  });

  useMotionValueEvent(progress, "change", (value) => {
    const next = Math.max(0, Math.min(DAYS, Math.round(value * DAYS)));
    setScrolled((current) => (current === next ? current : next));
  });

  const postsSoFar = SCHEDULE.filter(
    (slot) => slot.day <= revealed && slot.kind && slot.kind !== "shoot",
  ).length;

  return (
    <div ref={sectionRef} className="border-t border-white/10 px-6 py-20 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
          What a month looks like
        </p>
        <h2 className="mt-5 max-w-3xl text-3xl font-bold tracking-[-0.02em] text-white lg:text-5xl">
          One shoot. A month you never touch.
        </h2>

        <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-baseline gap-3">
              <span
                className="text-6xl font-bold tabular-nums tracking-[-0.03em] text-white lg:text-7xl"
                aria-hidden="true"
              >
                {postsSoFar}
              </span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-neutral-500">
                posts published
              </span>
            </div>
            <p className="mt-8 max-w-[44ch] text-lg leading-relaxed text-neutral-400">
              We shoot once. Everything after that — editing, scheduling,
              captions, posting, replying — happens without you in the room.
            </p>
            <p className="mt-6 max-w-[44ch] text-base leading-relaxed text-neutral-500">
              Replying matters more than people expect.{" "}
              <a
                href="https://sproutsocial.com/insights/social-media-customer-service-statistics/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-300 underline decoration-white/25 underline-offset-4 transition-colors duration-300 hover:decoration-white"
              >
                Sprout Social&apos;s 2025 Index
              </a>{" "}
              found 73% of social users will buy from a competitor if a brand
              doesn&apos;t respond.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-7 gap-2 lg:gap-3" aria-hidden="true">
              {WEEKDAYS.map((label, index) => (
                <div
                  key={`${label}-${index}`}
                  className="pb-1 text-center text-[10px] uppercase tracking-[0.14em] text-neutral-600"
                >
                  {label}
                </div>
              ))}
              {SCHEDULE.map((slot) => {
                const isOn = slot.day <= revealed;
                const filled = isOn && slot.kind !== null;
                const isShoot = slot.kind === "shoot";

                return (
                  <div
                    key={slot.day}
                    className={`flex aspect-square flex-col justify-between border p-1.5 transition-colors duration-500 lg:p-2 ${
                      filled
                        ? isShoot
                          ? "border-white bg-white"
                          : "border-white/25 bg-white/[0.07]"
                        : "border-white/10 bg-transparent"
                    }`}
                  >
                    <span
                      className={`text-[9px] tabular-nums ${
                        filled && isShoot ? "text-black/50" : "text-neutral-600"
                      }`}
                    >
                      {slot.day}
                    </span>
                    {filled && (
                      <span
                        className={`text-[8px] font-medium uppercase leading-tight tracking-[0.08em] lg:text-[9px] ${
                          isShoot ? "text-black" : "text-neutral-300"
                        }`}
                      >
                        {LABELS[slot.kind as string]}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <p className="mt-6 text-[11px] uppercase tracking-[0.16em] text-neutral-600">
              Illustrative schedule — one content day, 16 posts, four days a week
            </p>
          </div>
        </div>

        <p className="sr-only">
          A content day at the start of the month produces sixteen posts —
          reels, photos and carousels — published four days a week across the
          following four weeks.
        </p>
      </div>
    </div>
  );
}
