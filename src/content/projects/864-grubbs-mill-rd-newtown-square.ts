import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/864-grubbs-mill-rd-newtown-square";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/864-grubbs-mill-rd-newtown-square/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/864-grubbs-mill-rd-newtown-square.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "864-grubbs-mill-rd-newtown-square",
  title: "864 Grubbs Mill Rd, Newtown Square",
  description:
    "A restored farmhouse in Newtown Square — whitewashed brick, a stone wing, a dark-wood kitchen and wide plank floors.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-03-07",
      source: { system: "hdphotohub", siteId: 2015343 },
    },
  ],

  address: "864 Grubbs Mill Rd, Newtown Square, PA",
  locality: "Newtown Square, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A historic farmhouse restored with a modern hand: whitewashed walls, a stone wing kept raw, wide pale floorboards, a kitchen in dark wood with a matte black island, and fireplaces in almost every room. The house sits in open fields, and the last frame looks out over them.",
  ],

  images: [
    image("main", "01-front.jpg", "The white farmhouse"),
    image("main", "02-house-and-wall.jpg", "The house and its stone wall"),
    image("main", "03-stone-wing.jpg", "The stone wing"),
    image("main", "04-mudroom.jpg", "The mudroom against the stone wall"),
    image("main", "05-great-room.jpg", "The great room and its fireplace"),
    image("main", "06-kitchen.jpg", "The kitchen in dark wood"),
    image("main", "07-mural.jpg", "The mural wall in the living room"),
    image("main", "08-living-room.jpg", "The living room"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-view.jpg", "The view over the fields"),
  ],
};
