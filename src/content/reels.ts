// Vertical social reels embedded on /services/social-media-management.
//
// `title` is the real YouTube title (used for schema, aria-labels, and the
// iframe title). `caption` is what renders under the card — shorter, and
// written for someone evaluating whether to hire us rather than scrolling
// a feed.
//
// Thumbnails come from maxresdefault.jpg. YouTube's 16:9 thumbnail for a
// Short is a zoomed crop of the vertical frame rather than a letterboxed
// version, so centre-cropping it back to 9:16 reframes the subject
// correctly. oardefault.jpg (the true vertical frame) is not generated for
// every Short, so it can't be relied on.
export type Reel = {
  id: string;
  title: string;
  caption: string;
  client?: string;
  /**
   * A proper 9:16 still under /public/images/reels. Prefer one wherever we
   * have it: the YouTube fallback is a 1280x720 frame centre-cropped to 9:16,
   * which leaves only ~405px of real width to fill a card twice that wide.
   */
  poster?: string;
};

export const reels: Reel[] = [
  {
    id: "Mukcy-6qhWg",
    title: "A Day in the Life of an Interior Designer ☕ | Lauren Grosso Designs | OM Media",
    caption: "A day in the life",
    client: "Lauren Grosso Designs",
    poster: "/images/reels/Mukcy-6qhWg.jpg",
  },
  {
    id: "iu_NJb_7Lrw",
    title: "Speakeasy-Inspired Lower Level Renovation | Lakeside Custom Home Builders | OM Media",
    caption: "Speakeasy lower level",
    client: "Lakeside Custom Home Builders",
  },
  {
    id: "lrUt-HEcqbk",
    title: "You do great work, but your feed is quiet. We help get your business noticed 👀 #social #ommedia",
    caption: "Great work, quiet feed",
  },
  {
    id: "T7hfq2L3jCU",
    title: "Wait until you see the inside. ✨",
    caption: "Wait until you see the inside",
  },
];

/**
 * The still to show for a reel. One source of truth, because the fallback is
 * a compromise and every caller needs to inherit the same one: YouTube builds
 * a Short's 16:9 thumbnail as a zoomed crop rather than a letterbox, so
 * cropping it back to 9:16 reframes the subject correctly but leaves only
 * ~405px of real width. Any reel with a `poster` is sharp; the rest are soft
 * on a large card.
 */
export function reelPoster(reel: Reel): string {
  return reel.poster ?? `https://i.ytimg.com/vi/${reel.id}/maxresdefault.jpg`;
}
