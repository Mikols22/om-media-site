import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/bayfront-house-stone-harbor-mclaughlin";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/bayfront-house-stone-harbor-mclaughlin/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/bayfront-house-stone-harbor-mclaughlin.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "bayfront-house-stone-harbor-mclaughlin",
  title: "A Bayfront House — Stone Harbor",
  description:
    "A McLaughlin Construction house on the bay in Stone Harbor — a pool at the water, a pub in the basement and vaulted ceilings over the marsh.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2024-06-20",
      source: { system: "hdphotohub", siteId: 1557519 },
    },
  ],

  locality: "Stone Harbor, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Aerial photography", "Interior photography"],

  credits: [
    {
      name: "McLaughlin Construction",
      role: "Builder",
    },
  ],

  intro: [
    "This house was built to entertain, and the set follows the party: the pool and deck at the bay's edge, the great room under a vaulted, ribbed ceiling, and a full bar downstairs with its own sign over the bottles.",
    "From the air the lot reads clearly — house, pool, dock and the marsh beyond — and from the decks the view runs straight across the water, so the outdoor frames are taken late in the morning with the flag up and the bay blue.",
  ],

  images: [
    image("main", "01-front.jpg", "The front of the house and its shingle gables"),
    image("main", "02-aerial-rear.jpg", "The back of the house, pool and dock from the air"),
    image("main", "03-pool-overhead.jpg", "The pool from directly above"),
    image("main", "04-pool.jpg", "The pool at the edge of the bay"),
    image("main", "05-deck.jpg", "A deck table looking across the marsh"),
    image("main", "06-great-room.jpg", "The great room toward the bay"),
    image("main", "07-vaulted-ceiling.jpg", "The vaulted ceiling and its chandeliers"),
    image("main", "08-kitchen.jpg", "The kitchen island in navy and white"),
    image("main", "09-pub-sign.jpg", "The sign over the basement bar"),
    image("main", "10-bar.jpg", "The basement bar and its stools"),
    image("main", "11-family-room.jpg", "A family room with a linear fireplace"),
  ],
};
