import { ImageResponse } from "next/og";

export const runtime = "edge";

/**
 * Per-page social cards.
 *
 * One route rather than twenty opengraph-image.tsx files. Every page that has
 * no photograph of its own passes its own title and a short tag, so a share
 * of /faq and a share of /contact no longer look like the same link.
 *
 * Pages that DO have a photograph should not use this at all — see ogPhoto in
 * src/lib/ogImage.ts. This is a photography company; a real frame beats a
 * text card every time, and the only reason to generate one is that the page
 * genuinely has no image to show.
 *
 * Text is clamped rather than wrapped by the renderer: Satori has no
 * hyphenation, and a long unbroken title silently overflows the card instead
 * of shrinking. Clamping is visible in the preview, which is the failure you
 * want.
 */
const clamp = (value: string | null, max: number, fallback = "") => {
  const text = (value ?? "").trim() || fallback;
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = clamp(searchParams.get("title"), 70, "OM Media");
  const tag = clamp(searchParams.get("tag"), 90);

  // Long titles step down so they stay on the card.
  const titleSize = title.length > 46 ? 68 : title.length > 30 ? 84 : 100;

  return new ImageResponse(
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
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 8,
            textTransform: "uppercase",
            color: "#8a8a8a",
          }}
        >
          OM Media
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: titleSize,
              fontWeight: 800,
              letterSpacing: -2,
              lineHeight: 1.02,
              color: "#ffffff",
            }}
          >
            {title}
          </div>
          {tag ? (
            <div
              style={{
                display: "flex",
                marginTop: 28,
                fontSize: 30,
                lineHeight: 1.3,
                color: "#a3a3a3",
              }}
            >
              {tag}
            </div>
          ) : null}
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
    { width: 1200, height: 630 },
  );
}
