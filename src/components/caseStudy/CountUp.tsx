"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

/**
 * The page's one piece of self-starting motion.
 *
 * Reserved for the lead figure and nothing else. Fade-and-rise entrances on
 * every section are the default that reads as generated, and this page has
 * enough sections to make that obvious. One number moves; everything around
 * it holds still, which is what makes it land.
 *
 * It also earns the motion. 301.4K is an accumulation over three years, so
 * counting it up is the thing the number describes rather than decoration
 * applied to it.
 *
 * Runs once. A figure that re-animates every time it scrolls back into view
 * turns a statement into a fidget.
 *
 * Formatting is preserved exactly: "301.4K" keeps one decimal and its
 * suffix, "1,148" keeps its separator. The final frame is the string as
 * written, never a re-derived version of it, so what settles on screen is
 * always the measured value.
 */
export default function CountUp({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();

  const match = value.match(/^([^\d]*)([\d,.]+)(.*)$/);
  const prefix = match?.[1] ?? "";
  const digits = match?.[2] ?? "";
  const suffix = match?.[3] ?? "";
  const target = Number(digits.replace(/,/g, ""));
  const decimals = digits.includes(".") ? digits.split(".")[1]!.length : 0;
  const grouped = digits.includes(",");

  const [shown, setShown] = useState(() => (reduced ? value : null));

  useEffect(() => {
    if (reduced || !inView || !Number.isFinite(target) || target === 0) return;
    const controls = animate(0, target, {
      duration: 1.5,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => {
        const text = grouped
          ? Math.round(n).toLocaleString("en-US")
          : n.toFixed(decimals);
        setShown(`${prefix}${text}${suffix}`);
      },
      // Settle on the string as written, not on a re-derived one.
      onComplete: () => setShown(value),
    });
    return () => controls.stop();
  }, [inView, reduced, target, decimals, grouped, prefix, suffix, value]);

  return (
    <p ref={ref} className={className}>
      {/* Before it runs, the real value is in the DOM for anything that does
          not execute the animation — a crawler, a screenshot, print. */}
      {shown ?? value}
    </p>
  );
}
