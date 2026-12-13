/**
 * Social share images.
 *
 * Next merges `metadata` shallowly: a page that declares its own `openGraph`
 * object REPLACES the parent's rather than merging into it, so the image the
 * file convention would otherwise contribute is dropped. Every page that sets
 * `openGraph` therefore has to name its image explicitly — without that, 25 of
 * the site's pages once shared with no preview image at all.
 *
 * TWO KINDS OF CARD, AND WHICH TO REACH FOR
 *
 * ogPhoto() — a real photograph from the page itself. Always prefer it. This
 * is a photography company: a frame from the actual shoot is both the most
 * specific thing we can show and the best advertisement for the work. Project
 * pages and blog posts already do this with their own hero.
 *
 * ogCard() — a generated card carrying the page's own title. For pages that
 * genuinely have no photograph (contact, FAQ, terms). Specific beats generic:
 * a share of /faq should not look identical to a share of /book.
 *
 * OG_IMAGE — the site-wide fallback, and only that. If you are adding a page
 * and reaching for this, reach for one of the two above instead.
 */
export const OG_SIZE = { width: 1200, height: 630 } as const;

/** A generated card carrying this page's own title. */
export function ogCard(title: string, tag?: string) {
  const params = new URLSearchParams({ title });
  if (tag) params.set("tag", tag);
  return [
    {
      url: `/api/og?${params.toString()}`,
      ...OG_SIZE,
      alt: tag ? `${title} — ${tag}` : title,
    },
  ];
}

/**
 * A real photograph from the page. Always the better option when one exists.
 *
 * Served through Next's image optimizer rather than as the original file.
 * Measured on the live site before this was added: /portfolio/commercial was
 * handing out a 10MB, 5400px JPEG as its social image. Facebook rejects
 * anything over 8MB outright, so that page had a share image that silently
 * did not exist, and the 1.2MB ones were over WhatsApp's limit too. At w=1200
 * the same frames come back a couple of hundred KB.
 *
 * The optimizer answers with the original format unless the request says it
 * takes webp, and scrapers send Accept: *\/*, so Facebook gets JPEG.
 *
 * No width or height is declared. The optimizer preserves aspect ratio, so a
 * 3:2 frame comes back 1200x800, not 1200x630 — claiming 630 would be a lie
 * that platforms use for layout. Cards keep their dimensions because those we
 * control exactly.
 *
 * QUALITY MUST BE 75. DO NOT TUNE IT.
 *
 * Next 16 changed `images.qualities` to default to `[75]` and nothing else.
 * A `quality` PROP outside the list is quietly coerced to the nearest
 * allowed value, but a direct /_next/image request — which is all an
 * og:image is — is rejected outright with 400
 * INVALID_IMAGE_OPTIMIZE_REQUEST. This shipped as q=72 and every photo card
 * on the site was a dead link: Facebook drew the frame and left it blank.
 *
 * If a different quality is ever genuinely wanted, add it to
 * `images.qualities` in next.config.ts first. Changing the number here
 * alone silently breaks every share card again, and nothing in the build,
 * the typecheck or the lint will say a word.
 */
export function ogPhoto(url: string, alt: string) {
  const optimized = `/_next/image?url=${encodeURIComponent(url)}&w=1200&q=75`;
  return [{ url: optimized, alt }];
}

/**
 * The site-wide fallback card (src/app/opengraph-image.tsx). Used by the home
 * page, which is the one page the generic card is actually right for.
 */
export const OG_IMAGE = {
  url: "/opengraph-image",
  ...OG_SIZE,
  alt: "OM Media — Real Estate, Hospitality & Brand Photography and Video",
} as const;
