import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3135-geryville-pike-pennsburg";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3135-geryville-pike-pennsburg/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3135-geryville-pike-pennsburg.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3135-geryville-pike-pennsburg",
  title: "3135 Geryville Pike, Pennsburg",
  description:
    "An 18th-century stone farmhouse in Pennsburg — beamed rooms, a walk-in hearth, a bake oven and open land around it.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-07-08",
      source: { system: "hdphotohub", siteId: 309388 },
    },
  ],

  address: "3135 Geryville Pike, Pennsburg, PA",
  locality: "Pennsburg, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A stone farmhouse with its history intact: summer beams, wide boards, a cooking hearth with its iron crane and a bake oven, set on open lawns with a log outbuilding and a barn.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone farmhouse"),
    image("main", "02-stone.jpg", "The stone walls and garden"),
    image("main", "03-aerial.jpg", "The house and outbuildings from above"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-hearth.jpg", "The walk-in hearth"),
    image("main", "06-dining.jpg", "The dining room"),
    image("main", "07-sitting-room.jpg", "The keeping room"),
    image("main", "08-hall.jpg", "The stone hall"),
    image("main", "09-bake-oven.jpg", "The bake oven"),
    image("main", "10-bedroom.jpg", "A bedroom"),
  ],
};
