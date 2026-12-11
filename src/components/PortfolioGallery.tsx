"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useLenis } from "lenis/react";
import { useIsTouchDevice } from "@/lib/useIsTouchDevice";

// `alt` is either a single base string (appended with "1", "2", ... per
// image — fine for categories where the images don't need individually
// descriptive text) or a full per-image array, for categories like
// hospitality where they do.
function getAltText(alt: string | string[], index: number): string {
  return Array.isArray(alt) ? (alt[index] ?? `Image ${index + 1}`) : `${alt} ${index + 1}`;
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </svg>
  );
}

function Lightbox({
  images,
  alt,
  index,
  onIndexChange,
  onClose,
}: {
  images: string[];
  alt: string | string[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}) {
  const lenis = useLenis();

  // Lock scroll while the lightbox is open. Lenis (desktop) drives scroll
  // itself via its own wheel/RAF loop, so pausing it — not just toggling
  // `overflow` — is what actually stops it; the overflow lock still matters
  // on touch devices, where Lenis isn't mounted at all.
  useEffect(() => {
    lenis?.stop();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.body.style.overflow = previousOverflow;
    };
  }, [lenis]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        onIndexChange(Math.min(index + 1, images.length - 1));
      } else if (event.key === "ArrowLeft") {
        onIndexChange(Math.max(index - 1, 0));
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [index, images.length, onIndexChange, onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-4 sm:p-10"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-white/70 transition-colors duration-200 hover:text-white sm:right-8 sm:top-8"
      >
        <CloseIcon className="h-6 w-6" />
      </button>

      {/* eslint-disable-next-line @next/next/no-img-element -- full-res
          lightbox view of a locally-hosted image, sized to viewport rather
          than a fixed layout box */}
      <img
        src={images[index]}
        alt={getAltText(alt, index)}
        className="max-h-full max-w-full object-contain"
      />
    </motion.div>
  );
}

function DesktopGallery({
  images,
  alt,
  onOpen,
}: {
  images: string[];
  alt: string | string[];
  onOpen: (index: number) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const [extraScroll, setExtraScroll] = useState(0);

  // The strip's natural width isn't known until images have loaded and laid
  // out (they have no reserved intrinsic size), so measure it live and keep
  // the pin's scroll distance in sync — this is also what makes the pin
  // release exactly when the last image passes, rather than an arbitrary
  // fixed vh guess.
  //
  // The strip must be `w-max shrink-0`: as a plain flex item it shrinks to
  // the sticky parent's width, its own box never resizes as images load (only
  // its overflow does), so the ResizeObserver never fires and extraScroll
  // stays stuck at whatever was measured on mount. That silently broke
  // galleries whose images load slower than mount (B2-hosted architecture /
  // hospitality) while local ones happened to work. Each image's onLoad also
  // re-measures, as a belt-and-braces fallback.
  const measureRef = useRef<() => void>(() => {});

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;

    function measure() {
      const stripWidth = strip?.scrollWidth ?? 0;
      setExtraScroll(Math.max(0, stripWidth - window.innerWidth));
    }

    measureRef.current = measure;
    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(strip);
    window.addEventListener("resize", measure);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [images.length]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -extraScroll]);
  const smoothX = useSpring(x, { stiffness: 220, damping: 32, mass: 0.5 });

  return (
    <div
      ref={containerRef}
      style={{ height: `calc(100vh + ${extraScroll}px)` }}
      className="relative"
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div ref={stripRef} style={{ x: smoothX }} className="flex w-max shrink-0 gap-4 px-6 lg:gap-6 lg:px-12">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => onOpen(index)}
              className="group relative h-[60vh] flex-shrink-0 lg:h-[70vh]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- uniform
                  height with natural (unknown ahead of time) width per
                  image; next/image needs fixed dimensions that would either
                  distort or require hardcoding intrinsic sizes per photo */}
              <img
                src={src}
                alt={getAltText(alt, index)}
                onLoad={() => measureRef.current()}
                className="h-full w-auto object-contain transition-opacity duration-300 group-hover:opacity-80"
              />
            </button>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function MobileGallery({
  images,
  alt,
  onOpen,
}: {
  images: string[];
  alt: string | string[];
  onOpen: (index: number) => void;
}) {
  return (
    <div className="flex flex-col gap-4 px-6">
      {images.map((src, index) => (
        <button
          key={src}
          type="button"
          onClick={() => onOpen(index)}
          className="relative w-full"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- natural
              aspect ratio per image in a simple vertical stack */}
          <img src={src} alt={getAltText(alt, index)} className="w-full" />
        </button>
      ))}
    </div>
  );
}

function AllImagesGrid({
  id,
  images,
  alt,
  onOpen,
}: {
  id: string;
  images: string[];
  alt: string[];
  onOpen: (index: number) => void;
}) {
  return (
    <div id={id} className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4">
      {images.map((src, index) => (
        <button
          key={src}
          type="button"
          onClick={() => onOpen(index)}
          className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-zinc-900"
        >
          <Image
            src={src}
            alt={alt[index]}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </button>
      ))}
    </div>
  );
}

type LightboxState = { set: "strip" | "all"; index: number };

/**
 * `featuredIndices` (indexes into `images`) picks the subset shown in the
 * strip / mobile stack; the full set is then reachable via a "View all"
 * toggle that expands a thumbnail grid below. Without it, every image goes in
 * the strip and there's no toggle. The lightbox pages through whichever set
 * it was opened from.
 *
 * `layout="grid"` skips the scroll-driven strip entirely and lays every image
 * out as a thumbnail grid. Category pages are a curated reel and the strip
 * suits them; a project page is a property someone wants to scan and compare,
 * where being dragged through one frame at a time gets in the way.
 */
export default function PortfolioGallery({
  images,
  alt,
  featuredIndices,
  layout = "strip",
}: {
  images: string[];
  alt: string | string[];
  featuredIndices?: number[];
  layout?: "strip" | "grid";
}) {
  const isTouchDevice = useIsTouchDevice();
  const gridId = useId();
  const [showAll, setShowAll] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const allAlts = images.map((_, index) => getAltText(alt, index));
  const stripImages = featuredIndices ? featuredIndices.map((i) => images[i]) : images;
  const stripAlts = featuredIndices ? featuredIndices.map((i) => allAlts[i]) : allAlts;
  const hasMore = stripImages.length < images.length;

  const openStrip = (index: number) => setLightbox({ set: "strip", index });
  const lightboxImages = lightbox?.set === "all" ? images : stripImages;
  const lightboxAlts = lightbox?.set === "all" ? allAlts : stripAlts;

  if (layout === "grid") {
    return (
      <>
        <div className="px-6 lg:px-12">
          <AllImagesGrid
            id={gridId}
            images={images}
            alt={allAlts}
            onOpen={(index) => setLightbox({ set: "all", index })}
          />
        </div>
        <AnimatePresence>
          {lightbox !== null && (
            <Lightbox
              images={images}
              alt={allAlts}
              index={lightbox.index}
              onIndexChange={(index) => setLightbox({ ...lightbox, index })}
              onClose={() => setLightbox(null)}
            />
          )}
        </AnimatePresence>
      </>
    );
  }

  return (
    <>
      {isTouchDevice ? (
        <MobileGallery images={stripImages} alt={stripAlts} onOpen={openStrip} />
      ) : (
        <DesktopGallery images={stripImages} alt={stripAlts} onOpen={openStrip} />
      )}

      {hasMore && (
        <div className="mt-10 px-6 lg:px-12">
          <button
            type="button"
            onClick={() => setShowAll((value) => !value)}
            aria-expanded={showAll}
            aria-controls={gridId}
            className="border border-white/30 px-7 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:border-white"
          >
            {showAll ? "Hide full gallery" : `View all ${images.length} images`}
          </button>

          {showAll && (
            <AllImagesGrid
              id={gridId}
              images={images}
              alt={allAlts}
              onOpen={(index) => setLightbox({ set: "all", index })}
            />
          )}
        </div>
      )}

      <AnimatePresence>
        {lightbox !== null && (
          <Lightbox
            images={lightboxImages}
            alt={lightboxAlts}
            index={lightbox.index}
            onIndexChange={(index) => setLightbox({ ...lightbox, index })}
            onClose={() => setLightbox(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
