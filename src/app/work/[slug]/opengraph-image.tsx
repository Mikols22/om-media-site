import { ImageResponse } from "next/og";
import sharp from "sharp";
import { getProject, projects } from "@/content/projects";

/**
 * The social share image for a project page.
 *
 * WHY THIS IS A FILE CONVENTION AND NOT `openGraph.images`
 *
 * The page used to name its hero photo directly in `generateMetadata`:
 *
 *   images: [{ url: project.images[0].src, alt: ... }]
 *
 * which produced `og:image` and nothing else. Facebook got a bare URL on a
 * third-party host (Backblaze) with no type and no dimensions, and drew the
 * card with an empty image well — the failure Oscar kept hitting when pasting
 * a project link into a post. Measured on the live site before this existed,
 * /work/radnor-jewelers emitted exactly three image tags: og:image,
 * og:image:alt, twitter:image. No width, no height, no type.
 *
 * File-based metadata has higher priority than `generateMetadata` (see
 * node_modules/next/dist/docs/01-app/03-api-reference/04-functions/generate-metadata.md),
 * and it is the only way to get `og:image:width`, `og:image:height` and
 * `og:image:type` emitted automatically and correctly. Platforms use those to
 * lay the card out before the bytes arrive; without them the first share of a
 * link is routinely blank even when the image is perfectly fetchable.
 *
 * So: do not reintroduce `openGraph.images` on this route. It would be
 * overridden here anyway, and the two would drift.
 *
 * WHY THE CARD IS THE PHOTOGRAPH AND NOTHING ELSE
 *
 * This is a photography company. A frame from the actual shoot is the best
 * advertisement the link can carry, and the platform already prints the title
 * and description directly beneath the image — overlaying the title on the
 * photo would just say it twice. Same reasoning as `ogPhoto` in
 * src/lib/ogImage.ts, which the rest of the site uses.
 *
 * WHY SHARP RESIZES THE PHOTO INSTEAD OF SATORI DRAWING IT
 *
 * ImageResponse can take an <img>, but it inlines the bytes as a data URL and
 * renders through resvg, whose XML parser has a hard buffer ceiling. Measured
 * here: a 9504x6336 original (10.6MB as base64) dies with "Input buffer has
 * corrupt header: ... Buffer size limit exceeded". These images are
 * prerendered at build time, so one oversized hero anywhere in the catalogue
 * would take down the whole production build. sharp has no such ceiling, is
 * far faster, and emits JPEG — a photographic 1200x630 PNG out of satori ran
 * 0.56MB for a small source, where the JPEG is a fraction of that.
 */

export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";
export const alt = "A photograph from an OM Media shoot";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

/**
 * The hero's bytes.
 *
 * A remote asset (Backblaze, when NEXT_PUBLIC_ASSET_URL is set) is fetched. A
 * root-relative path is read straight off disk out of `public/` rather than
 * fetched over HTTP: at build time there is no server listening on this site
 * to answer it, so an HTTP round trip would fail for every project at once.
 */
async function loadHero(src: string): Promise<Buffer | null> {
  if (!src.startsWith("http")) {
    try {
      const { readFile } = await import("node:fs/promises");
      const { join } = await import("node:path");
      return await readFile(join(process.cwd(), "public", src));
    } catch {
      return null;
    }
  }

  // Retried, because these are baked at build time: a single failed fetch
  // does not just drop one card, it freezes that project's title card into
  // the static output until something else forces a rebuild. 131 remote
  // fetches per build is enough for one to go wrong eventually. Three tries
  // costs nothing on the happy path.
  //
  // (Do not read a small output file as a failed fetch. 7-keats-rd-yardley
  // renders a correct 16KB card because the photograph is a moonrise — a
  // near-empty night sky compresses to almost nothing, while a detailed
  // interior runs 270KB. Byte size says nothing about whether the photo
  // arrived.)
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const response = await fetch(src);
      if (response.ok) return Buffer.from(await response.arrayBuffer());
    } catch {
      // fall through to the retry
    }
    await new Promise((resolve) => setTimeout(resolve, 300 * (attempt + 1)));
  }
  return null;
}

const asJpeg = (input: Buffer) =>
  sharp(input)
    .resize(size.width, size.height, { fit: "cover", position: "centre" })
    .jpeg({ quality: 82, progressive: true })
    .toBuffer();

/** A branded card for a project whose photograph we could not read. */
async function titleCard(title: string): Promise<Buffer> {
  const png = await new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#000000",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 8, color: "#8a8a8a" }}>
          OM MEDIA
        </div>
        <div
          style={{
            display: "flex",
            fontSize: title.length > 46 ? 68 : title.length > 30 ? 84 : 100,
            fontWeight: 800,
            letterSpacing: -2,
            lineHeight: 1.02,
            color: "#ffffff",
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ display: "flex", width: 72, height: 3, background: "#ffffff" }} />
          <div
            style={{
              display: "flex",
              marginLeft: 24,
              fontSize: 22,
              letterSpacing: 2,
              color: "#8a8a8a",
            }}
          >
            om-media.com
          </div>
        </div>
      </div>
    ),
    size,
  ).arrayBuffer();

  // Converted so every card on this route is the JPEG that `contentType`
  // promises. A route that declared image/jpeg and handed back a PNG would be
  // lying to the scraper in exactly the way this file exists to stop.
  return asJpeg(Buffer.from(png));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  const title = project?.title ?? "OM Media";
  const hero = project?.images[0];

  // Nothing in here may throw: these are prerendered, so an exception is a
  // failed production deploy rather than one ugly card.
  let body: Buffer | null = null;
  if (hero) {
    const bytes = await loadHero(hero.src);
    if (bytes) {
      try {
        body = await asJpeg(bytes);
      } catch {
        body = null;
      }
    }
  }
  if (!body) body = await titleCard(title);

  return new Response(new Uint8Array(body), {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
