import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5188-mountain-top-rd-e-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5188-mountain-top-rd-e-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5188-mountain-top-rd-e-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5188-mountain-top-rd-e-new-hope",
  title: "5188 Mountain Top Rd E, New Hope",
  description:
    "A contemporary house in a woodland garden in New Hope — a spiral stair, a glass-walled family room, a library bar and a pool among the trees.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-07-06",
      source: { system: "hdphotohub", siteId: 1033022 },
    },
  ],

  address: "5188 Mountain Top Rd E, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Lisa Frushone",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A house and garden designed together: the pool, terraces, sculptures and planting wrap around the house, and the rooms open onto them through walls of glass. The spiral stair and the library bar are the interior moments worth a frame.",
  ],

  images: [
    image("main", "01-front.jpg", "The contemporary house in its garden"),
    image("main", "02-aerial.jpg", "The house and pool from the air"),
    image("main", "03-pool.jpg", "The pool among the gardens"),
    image("main", "04-sculpture.jpg", "Sculptures in the garden"),
    image("main", "05-living-room.jpg", "The living room and spiral stair"),
    image("main", "06-spiral-stair.jpg", "The spiral stair"),
    image("main", "07-kitchen.jpg", "The kitchen under a skylight"),
    image("main", "08-family-room.jpg", "The family room and its glass wall"),
    image("main", "09-library-bar.jpg", "The library and bar"),
    image("main", "10-terrace.jpg", "The pool terrace"),
  ],
};
