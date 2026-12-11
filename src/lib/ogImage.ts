/**
 * The generated social card (src/app/opengraph-image.tsx), as an explicit
 * `openGraph.images` value.
 *
 * Next merges `metadata` shallowly: a page that declares its own `openGraph`
 * object REPLACES the parent's rather than merging into it, so the image the
 * file convention would otherwise contribute is dropped. Every page that sets
 * `openGraph` therefore has to name the image itself — without this, 25 of the
 * site's 35 pages shared with no preview image at all.
 *
 * Resolved against `metadataBase` in the root layout, so the relative path is
 * fine in every environment.
 */
export const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "OM Media — Real Estate, Hospitality & Brand Photography and Video",
} as const;
