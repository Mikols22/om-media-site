import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/640-gate-house-lane-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/640-gate-house-lane-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/640-gate-house-lane-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "640-gate-house-lane-philadelphia",
  title: "640 Gate House Lane, Philadelphia",
  description:
    "A contemporary in Chestnut Hill set into a wooded slope — timber, stone and glass, a long dining room, a stone fireplace and a roof terrace in the trees.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-10-04",
      source: { system: "hdphotohub", siteId: 379803 },
    },
  ],

  address: "640 Gate House Lane, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A modern house that steps down a wooded hillside, clad in mahogany and stacked stone with a glass tower at its centre. Shot at dusk and by day: the double-height entry, the long dining and living room, a white kitchen, and terraces high in the canopy.",
  ],

  images: [
    image("main", "01-front.jpg", "The house in the trees at dusk"),
    image("main", "02-tower.jpg", "The glass tower at night"),
    image("main", "03-woods.jpg", "The house in the woods"),
    image("main", "04-door.jpg", "The front door"),
    image("main", "05-stair.jpg", "The stone stair wall"),
    image("main", "06-living-room.jpg", "The living room and fireplace"),
    image("main", "07-kitchen.jpg", "The kitchen"),
    image("main", "08-dining.jpg", "The long dining room"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-terrace.jpg", "The roof terrace"),
  ],
};
