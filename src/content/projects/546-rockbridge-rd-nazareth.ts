import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/546-rockbridge-rd-nazareth";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/546-rockbridge-rd-nazareth/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/546-rockbridge-rd-nazareth.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "546-rockbridge-rd-nazareth",
  title: "546 Rockbridge Rd, Nazareth",
  description:
    "A brick colonial in Nazareth with a pool lit by lanterns at dusk, a billiards room, a stone-fireplace family room and a white kitchen.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-04-17",
      source: { system: "hdphotohub", siteId: 922292 },
    },
  ],

  address: "546 Rockbridge Rd, Nazareth, PA",
  locality: "Nazareth, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Katie Werner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Shot at dusk for the pool and the lanterns, and again by day for the rooms. The house is large and traditional, with a curving stair, a billiards room, a family room around a stone fireplace and a big white kitchen; the aerial shows it on open farmland.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The brick colonial at dusk"),
    image("main", "02-pool-dusk.jpg", "The pool and lanterns at dusk"),
    image("main", "03-pool.jpg", "The pool and the back of the house"),
    image("main", "04-aerial.jpg", "The house in the fields from the air"),
    image("main", "05-stair.jpg", "The curving stair"),
    image("main", "06-dining.jpg", "The dining room"),
    image("main", "07-billiards.jpg", "The billiards room"),
    image("main", "08-family-room.jpg", "The family room and stone fireplace"),
    image("main", "09-kitchen.jpg", "The kitchen"),
    image("main", "10-office.jpg", "The study"),
  ],
};
