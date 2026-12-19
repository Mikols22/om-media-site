import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/77-mt-airy-rd-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/77-mt-airy-rd-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/77-mt-airy-rd-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "77-mt-airy-rd-pipersville",
  title: "77 Mt Airy Rd, Pipersville",
  description:
    "A craftsman-style house on the bluffs above the Delaware near Pipersville — timber-framed rooms, a stone fireplace, a spiral stair, a pool and river views.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-05-26",
      source: { system: "hdphotohub", siteId: 261916 },
    },
  ],

  address: "77 Mt Airy Rd, Pipersville, PA",
  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A big house in the Arts and Crafts spirit, set on wooded land high above the river. Timber beams and fir trim throughout, a great room for a long table, a stone fireplace, a spiral stair to a study, and a pool and stone terrace looking out over the valley.",
  ],

  images: [
    image("main", "01-front.jpg", "The craftsman house and its court"),
    image("main", "02-river.jpg", "The Delaware from above the house"),
    image("main", "03-aerial.jpg", "The house in the woods"),
    image("main", "04-great-room.jpg", "The great room"),
    image("main", "05-living-room.jpg", "The living room and stone fireplace"),
    image("main", "06-kitchen.jpg", "The kitchen"),
    image("main", "07-study.jpg", "The study"),
    image("main", "08-spiral.jpg", "The spiral stair from above"),
    image("main", "09-pool.jpg", "The pool and the view"),
    image("main", "10-outdoor-fireplace.jpg", "The outdoor fireplace"),
  ],
};
