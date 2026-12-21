// Blog posts are stored as typed content blocks rather than MDX so the blog
// needs no markdown toolchain — see BlogBody.tsx for the renderer.
export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "image"; src: string; alt: string }
  | { type: "video"; youTubeId: string; title: string }
  | { type: "note"; text: string }
  | { type: "links"; items: { label: string; href: string }[] }
  | { type: "gallery"; images: { src: string; alt: string }[] };

export type BlogPost = {
  slug: string;
  title: string;
  /** Meta description and the excerpt shown on the index. Keep under ~160 chars. */
  description: string;
  /** ISO date (YYYY-MM-DD). Drives sort order and the Article schema. */
  date: string;
  author: string;
  category: BlogCategory;
  tags: string[];
  hero: { src: string; alt: string };
  blocks: BlogBlock[];
};

export const BLOG_CATEGORIES = [
  "Real Estate",
  "Hospitality",
  "Interior Design",
  "Builders & Trades",
  "The OM hOMe Show",
  "Social Media",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

/** Rough reading time from the post's prose, at ~220 words per minute. */
export function readingMinutes(post: BlogPost): number {
  const words = post.blocks.reduce((total, block) => {
    if (block.type === "ul") {
      return total + block.items.join(" ").split(/\s+/).length;
    }
    if (block.type === "image" || block.type === "video" || block.type === "links" || block.type === "gallery") return total;
    return total + block.text.split(/\s+/).length;
  }, 0);
  return Math.max(1, Math.round(words / 220));
}

export function formatPostDate(date: string): string {
  // Parsed as UTC noon so the displayed day can't shift by timezone.
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
