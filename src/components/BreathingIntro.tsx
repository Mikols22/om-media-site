"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * The landing moment: OM, breathing, resolving to OM MEDIA.
 *
 * A real breath is asymmetric: the exhale runs about half again as long as
 * the inhale, with a held beat between them. Two details separate breathing
 * from throbbing, and both were wrong in the first version of this.
 *
 * The ratio. Equal legs read as a pulse. 0.95s in against 1.45s out is the
 * rhythm of someone at rest.
 *
 * The easing at the turns. An ease-out inhale front-loads — it rushes to
 * nearly full size in the first third and then crawls, which reads as a gasp;
 * an ease-in exhale does the mirror of it and collapses at the end. A breath
 * eases at both ends of both legs, so each leg runs on ease-in-out and the
 * motion is slowest exactly where the lungs change direction.
 *
 * The glow behind runs the same cycle slightly wider, the way light moves
 * when a chest rises.
 *
 * Three rules this has to obey, because a splash screen that gets them wrong
 * is worse than no splash screen:
 *
 *   once per session   sessionStorage, so it is a greeting rather than a toll
 *                      gate on every navigation
 *   never traps        any click, key, scroll or touch dismisses it instantly
 *   never required     reduced motion gets the wordmark still, held briefly
 *                      and then gone — it was skipping the greeting entirely,
 *                      which on phones (where Reduce Motion is commonly on)
 *                      meant a share of visitors saw no brand moment at all.
 *                      If the storage read throws it still shows at most once
 *                      and leaves
 *
 * It overlays rather than blocks: the page renders behind it the whole time,
 * so nothing about the real load is delayed by this.
 */
const SEEN_KEY = "om-intro-seen";

const INHALE = 0.95;
const HOLD = 0.2;
const EXHALE = 1.45;
const WORDMARK_AT = INHALE + HOLD + EXHALE - 0.35;
const LEAVE_AT = WORDMARK_AT + 0.95;
// Reduced motion: long enough to read, short enough not to be a toll gate.
const STILL_AT = 1.15;

const easeOut = [0.16, 1, 0.3, 1] as const;
// Slow at both ends — the curve the breath itself runs on.
const easeBreath = [0.65, 0, 0.35, 1] as const;

export default function BreathingIntro() {
  const reduced = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Private mode and locked-down browsers throw here. Showing it once and
      // moving on is the right failure: the page is never held up either way.
    }
    // Whether to greet this visitor is held in sessionStorage, which exists
    // only on the client, so it cannot be a lazy initial state without a
    // hydration mismatch. Reading an external system on mount is the case the
    // rule's own text allows; it fires because the read is synchronous rather
    // than inside a subscription callback. Deferring it by a frame would let
    // the page paint before the overlay arrived — a visible flash, which is
    // worse than the cascading render this warns about.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!seen) setShow(true);
  }, []);

  useEffect(() => {
    if (!show) return;
    const done = () => setShow(false);
    const timer = window.setTimeout(done, (reduced ? STILL_AT : LEAVE_AT) * 1000);
    const opts = { passive: true } as const;
    window.addEventListener("pointerdown", done, opts);
    window.addEventListener("keydown", done);
    window.addEventListener("wheel", done, opts);
    window.addEventListener("touchstart", done, opts);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pointerdown", done);
      window.removeEventListener("keydown", done);
      window.removeEventListener("wheel", done);
      window.removeEventListener("touchstart", done);
    };
  }, [show, reduced]);

  // The three legs of one breath, as keyframes with per-leg easing.
  const breath = {
    scale: [0.94, 1.045, 1.045, 1],
    opacity: [0.28, 1, 1, 0.92],
    letterSpacing: ["0.42em", "0.58em", "0.58em", "0.5em"],
  };
  const breathTiming = {
    duration: INHALE + HOLD + EXHALE,
    times: [0, INHALE / (INHALE + HOLD + EXHALE), (INHALE + HOLD) / (INHALE + HOLD + EXHALE), 1],
    // One easing for the whole cycle, not one per segment. A per-segment list
    // that mixes a bezier with "linear" makes framer-motion emit non-monotonic
    // WAAPI offsets, and the browser throws on it — which, because this
    // component is mounted in the root layout, took down every page on the
    // site. The hold does not need its own easing: the scale and opacity
    // values simply repeat across it, so nothing moves there regardless.
    ease: easeBreath,
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: easeOut } }}
        >
          {/* the light that moves with the breath */}
          <motion.div
            className="pointer-events-none absolute h-[60vmin] w-[60vmin] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(255,247,232,0.13) 0%, transparent 68%)" }}
            initial={reduced ? { scale: 1.1, opacity: 0.55 } : { scale: 0.7, opacity: 0 }}
            animate={
              reduced
                ? { scale: 1.1, opacity: 0.55 }
                : { scale: [0.7, 1.25, 1.25, 0.95], opacity: [0, 0.9, 0.9, 0.3] }
            }
            transition={reduced ? { duration: 0 } : breathTiming}
          />

          <motion.span
            className="relative font-display text-[22vmin] leading-none text-white sm:text-[16vmin]"
            initial={
              reduced
                ? { scale: 1, opacity: 1, letterSpacing: "0.5em" }
                : { scale: 0.94, opacity: 0.28, letterSpacing: "0.42em" }
            }
            animate={reduced ? { scale: 1, opacity: 1, letterSpacing: "0.5em" } : breath}
            transition={reduced ? { duration: 0 } : breathTiming}
          >
            {/* the tracking pushes the pair right; pull it back so OM sits centred */}
            <span className="inline-block translate-x-[0.25em]">OM</span>
          </motion.span>

          <motion.span
            className="relative mt-[3vmin] text-[2.6vmin] uppercase text-white/55 sm:text-[1.5vmin]"
            style={{ letterSpacing: "0.62em" }}
            initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              reduced
                ? { duration: 0 }
                : { duration: 0.8, delay: WORDMARK_AT, ease: easeOut }
            }
          >
            <span className="inline-block translate-x-[0.31em]">Media</span>
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
