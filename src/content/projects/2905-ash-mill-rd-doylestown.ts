import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2905-ash-mill-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2905-ash-mill-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2905-ash-mill-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2905-ash-mill-rd-doylestown",
  title: "2905 Ash Mill Rd, Doylestown",
  description:
    "A modernist house in the woods outside Doylestown — glass walls, a double-height living room, a lap pool and a red-doored entry.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-04-09",
      source: { system: "hdphotohub", siteId: 1365305 },
    },
  ],

  address: "2905 Ash Mill Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Laurie Dau",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A house that is pure architecture: white walls, glass grids and a red front door set among bare trees, photographed at dusk when the glass glows. Inside, the double-height living room looks straight into the woods; outside, a long lap pool runs between white walls.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The modern house lit at dusk"),
    image("main", "02-night.jpg", "The house from the deck at dusk"),
    image("main", "03-tower.jpg", "The house in the woods"),
    image("main", "04-pool.jpg", "The lap pool"),
    image("main", "05-pool-wall.jpg", "The pool and its white walls"),
    image("main", "06-glass-wall.jpg", "The glass wall of the living room"),
    image("main", "07-living-room.jpg", "The double-height living room"),
    image("main", "08-dining.jpg", "The dining room and stair"),
    image("main", "09-study.jpg", "The study"),
    image("main", "10-kitchen.jpg", "The kitchen"),
  ],
};
