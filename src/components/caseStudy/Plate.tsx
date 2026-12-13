"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { useIsTouchDevice } from "@/lib/useIsTouchDevice";

/**
 * A full-width frame between movements, drifting very slightly as it passes.
 *
 * Not an entrance animation. The same treatment applies to all three plates,
 * so it reads as how photography behaves on this page rather than as an
 * effect bolted onto each section.
 *
 * The range is deliberately small — 1.06 to 1 across the whole pass. Enough
 * that the picture feels alive behind the text; not enough to notice as
 * movement, which on a page someone opens from an email would be noise.
 *
 * useSpring is not smoothing here, it is required: a useTransform taken
 * straight off scrollYProgress and fed into style silently never updates the
 * DOM in this app (see the note in CLAUDE.md and HeroHeadlineReveal). The
 * value freezes at its initial state with no error.
 *
 * Touch and reduced motion get the still frame. Scroll-linked transforms
 * under touch scrolling are the thing that reads as jank, which is the same
 * reason Lenis and the home page pins are off there.
 */
export default function Plate({
  image,
  priority = false,
}: {
  image: { src: string; alt: string };
  priority?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const isTouch = useIsTouchDevice();
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smoothed = useSpring(scrollYProgress, {
    stiffness: 400,
    damping: 45,
    mass: 0.3,
  });
  const scale = useTransform(smoothed, (p) => 1.06 - p * 0.06);

  const still = isTouch || reduced;

  return (
    <figure
      ref={ref}
      className="relative my-20 h-[55vh] min-h-[320px] w-full overflow-hidden sm:my-28 sm:h-[70vh]"
    >
      <motion.div
        className="absolute inset-0"
        style={still ? undefined : { scale }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
    </figure>
  );
}
