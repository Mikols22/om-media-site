"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { MosaicTile } from "@/content/mosaic";

/**
 * Editorial image mosaic: tiles in blocks of six — one large frame and five
 * smaller ones — with the large frame alternating left and right from block
 * to block. Tiles rise in as they scroll into view, zoom gently on hover and
 * reveal their property and place. Tiles with an `href` link to the project.
 * Used on the hospitality and builders & developers service pages.
 *
 * Desktop: 12-column grid with `grid-flow-dense`, so the right-hand large
 * frame in odd blocks lets the two small tiles beside it fill in on the left.
 * Mobile: two columns; the large frame and the last tile of each block span
 * both.
 */
const DESKTOP_SPANS = [
  "lg:col-span-7 lg:row-span-2",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
];

const MOBILE_SPANS = ["col-span-2 row-span-2", "", "", "", "", "col-span-2"];

export default function ImageMosaic({ tiles }: { tiles: MosaicTile[] }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="grid grid-flow-dense auto-rows-[44vw] grid-cols-2 gap-2 sm:auto-rows-[30vw] lg:auto-rows-[clamp(200px,19vw,300px)] lg:grid-cols-12 lg:gap-3">
      {tiles.map((tile, index) => {
        const slot = index % 6;
        const block = Math.floor(index / 6);
        const isLarge = slot === 0;
        const mirror = isLarge && block % 2 === 1 ? "lg:col-start-6" : "";
        const className = `group relative overflow-hidden rounded-sm bg-neutral-900 ${MOBILE_SPANS[slot]} ${DESKTOP_SPANS[slot]} ${mirror}`;

        const inner = (
          <>
            <Image
              src={tile.src}
              alt={tile.alt}
              fill
              sizes={
                isLarge
                  ? "(min-width: 1024px) 58vw, 100vw"
                  : "(min-width: 1024px) 34vw, 50vw"
              }
              className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-100 transition-opacity duration-500 lg:opacity-0 lg:group-hover:opacity-100" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 transition-all duration-500 lg:translate-y-2 lg:p-6 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
              <p className="text-sm font-medium text-white lg:text-base">
                {tile.title}
              </p>
              {tile.place && (
                <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-white/70">
                  {tile.place}
                </p>
              )}
            </div>
          </>
        );

        return (
          <motion.figure
            key={tile.src}
            className={className}
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.9, delay: (slot % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            {tile.href ? (
              <Link href={tile.href} className="absolute inset-0" aria-label={`${tile.title}${tile.place ? `, ${tile.place}` : ""}`}>
                {inner}
              </Link>
            ) : (
              inner
            )}
          </motion.figure>
        );
      })}
    </div>
  );
}
