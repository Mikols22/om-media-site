import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2353-lower-barness-rd-warrington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2353-lower-barness-rd-warrington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2353-lower-barness-rd-warrington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2353-lower-barness-rd-warrington",
  title: "2353 Lower Barness Rd, Warrington",
  description:
    "A brick colonial in Warrington with deep gardens, a pool, a wraparound deck and a primary bath in white marble.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-06-08",
      source: { system: "hdphotohub", siteId: 287592 },
    },
  ],

  address: "2353 Lower Barness Rd, Warrington, PA",
  locality: "Warrington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A classic center-hall house with gardens all the way round: brick paths, a big deck, a fire-pit terrace and a pool among the trees. Inside, a living room with a fireplace, a cherry kitchen open to the family room, and a newly done marble bath.",
  ],

  images: [
    image("main", "01-front.jpg", "The brick colonial and its gardens"),
    image("main", "02-aerial.jpg", "The pool and garden from above"),
    image("main", "03-living-room.jpg", "The living room and fireplace"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-family-room.jpg", "The family room"),
    image("main", "07-loft.jpg", "The beamed loft room"),
    image("main", "08-primary-bath.jpg", "The primary bath"),
    image("main", "09-deck.jpg", "The deck"),
    image("main", "10-pool.jpg", "The pool"),
  ],
};
