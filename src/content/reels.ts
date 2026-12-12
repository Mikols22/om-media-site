// Vertical social reels: the wall on the home page, and the grid on
// /services/social-media-management.
//
// `title` is the real YouTube title (used for schema, aria-labels and the
// iframe title). `caption` is what renders under the card — shorter, and
// written for someone evaluating whether to hire us rather than scrolling a
// feed.
//
// THUMBNAILS, AND THE THING THAT WAS ASSUMED BUT NOT CHECKED
//
// This file used to say oardefault.jpg — YouTube's true vertical frame — "is
// not generated for every Short, so it can't be relied on", and fell back to
// maxresdefault for everything: a 1280x720 frame centre-cropped to 9:16,
// which leaves only ~405px of real width and is visibly soft on a large card.
//
// That was half right. It is not generated for every Short, but it is
// generated for most of them. Probing all 45 Shorts on the channel: 18 have a
// real vertical still (1080x1920, 1215x2160, 720x1280 or 1080x1440) and the
// rest return a 120x90 grey placeholder — which is how you tell, since the
// request succeeds either way. `vertical: true` marks the ones that were
// confirmed by that probe. Nothing here is guessed.
//
// A hand-exported 9:16 still under /public/images/reels beats both; `poster`
// takes precedence where we have one.
export type Reel = {
  id: string;
  title: string;
  caption: string;
  client?: string;
  /** A hand-made 9:16 still under /public/images/reels. Best of the three. */
  poster?: string;
  /** Confirmed to have a real vertical oardefault.jpg (see note above). */
  vertical?: boolean;
};

export const reels: Reel[] = [
  {
    id: "Mukcy-6qhWg",
    title: "A Day in the Life of an Interior Designer ☕ | Lauren Grosso Designs | OM Media",
    caption: "A day in the life",
    client: "Lauren Grosso Designs",
    poster: "/images/reels/Mukcy-6qhWg.jpg",
    vertical: true,
  },
  {
    id: "f3PRl-Stf7w",
    title: "This James Hardie Makeover Changed Everything!",
    caption: "A siding makeover, start to finish",
    vertical: true,
  },
  {
    id: "jnHHSUtGyHA",
    title: "A Collected Colonial Farmhouse Tour ✨ | Bare Root Designs | OM Media",
    caption: "A collected colonial",
    client: "Bare Root Designs",
    vertical: true,
  },
  {
    id: "r7qr_Zt6ZPs",
    title: "English-Inspired Kitchen Renovation in Yardley, PA | Color & Crown Interior Design",
    caption: "An English-inspired kitchen",
    client: "Color & Crown Interior Design",
    vertical: true,
  },
  {
    id: "8XUzPDaNjuw",
    title: "Why Every Luxury Home Needs a Custom Wine Cellar 🍷",
    caption: "The case for a wine cellar",
    vertical: true,
  },
  {
    id: "uBBG4x0RlZc",
    title: "The Secret to an Incredible Lower Level Remodel",
    caption: "The lower level, rethought",
    vertical: true,
  },
  {
    id: "80_srl-pDjU",
    title: "$4.995M New Hope Estate on 30 Acres 🌿 | Paxson Hill Farm | Nick Esser - Addison Wolfe | OM Media",
    caption: "Thirty acres in New Hope",
    client: "Addison Wolfe",
    vertical: true,
  },
  {
    id: "iDO-onbKjn4",
    title: "Wait Until You See This Primary Suite 🤯",
    caption: "Inside the primary suite",
    vertical: true,
  },
  {
    id: "lrUt-HEcqbk",
    title: "You do great work, but your feed is quiet. We help get your business noticed 👀 #social #ommedia",
    caption: "Great work, quiet feed",
    vertical: true,
  },
  {
    id: "RLwazzgRGxg",
    title: "What Luxury Homeowners Really Want",
    caption: "What luxury buyers look for",
    vertical: true,
  },
  {
    id: "X1awf6NdXSo",
    title: "This Is Peak Luxury Living ✨🏡",
    caption: "What peak luxury looks like",
    vertical: true,
  },
  {
    id: "dxIHnXjI7l8",
    title: "Want a Bigger Kitchen? Expand Inside Before You Build Out | Gemmi Construction | OM Media",
    caption: "Expand inside before you build out",
    client: "Gemmi Construction",
    vertical: true,
  },
  {
    id: "dIaxPT6aNL0",
    title: "This Luxury Basement Is Every Golfer's Dream",
    caption: "A basement built for golf",
    vertical: true,
  },
  {
    id: "Lcr6V1CjryI",
    title: "Meet Jen, Interior Architect 📐 | Lauren Grosso Designs | OM Media",
    caption: "Meet Jen, interior architect",
    client: "Lauren Grosso Designs",
    vertical: true,
  },
  {
    id: "QLXnFcbrU7k",
    title: "Twilights are one of the best ways to grab your audience's attention. Book more of them with OM!",
    caption: "Why twilight shoots work",
    vertical: true,
  },
  {
    id: "z6rRFEWcni0",
    title: "BTS of how we shoot our reels for builders",
    caption: "How we shoot reels for builders",
    vertical: true,
  },
  // No vertical still on YouTube, so these two are soft on a big card. They
  // stay on the services page, where the cards are smaller, and are kept off
  // the home wall. A hand-exported 9:16 still would let either back on.
  {
    id: "iu_NJb_7Lrw",
    title: "Speakeasy-Inspired Lower Level Renovation | Lakeside Custom Home Builders | OM Media",
    caption: "Speakeasy lower level",
    client: "Lakeside Custom Home Builders",
  },
  {
    id: "T7hfq2L3jCU",
    title: "Wait until you see the inside. ✨",
    caption: "Wait until you see the inside",
  },
];

/**
 * The home page wall. Only reels with a sharp vertical still, so no card on
 * the wall is a centre-cropped 16:9 frame sitting next to one that isn't.
 */
export const wallReels: Reel[] = reels.filter(
  (reel) => reel.poster || reel.vertical,
);

/**
 * The still to show for a reel. One source of truth, because the fallback is
 * a compromise and every caller needs to inherit the same one.
 */
export function reelPoster(reel: Reel): string {
  if (reel.poster) return reel.poster;
  const frame = reel.vertical ? "oardefault" : "maxresdefault";
  return `https://i.ytimg.com/vi/${reel.id}/${frame}.jpg`;
}
