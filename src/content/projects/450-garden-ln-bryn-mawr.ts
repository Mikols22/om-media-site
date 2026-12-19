import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/450-garden-ln-bryn-mawr";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/450-garden-ln-bryn-mawr/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/450-garden-ln-bryn-mawr.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "450-garden-ln-bryn-mawr",
  title: "450 Garden Ln, Bryn Mawr",
  description:
    "A classic colonial in Bryn Mawr on landscaped grounds — a curving stair, a skylit family room, a pool garden, a loggia and a formal parterre.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-06-21",
      source: { system: "hdphotohub", siteId: 294839 },
    },
  ],

  address: "450 Garden Ln, Bryn Mawr, PA",
  locality: "Bryn Mawr, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Franz Rabauer",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A gracious yellow colonial set among old trees and serious gardens: box parterres with a fountain, a brick-floored loggia, a pool in a stone garden. Inside, a sweeping stair, a study with a fireplace and a kitchen opening to a skylit family room.",
  ],

  images: [
    image("main", "01-front.jpg", "The house across its gardens"),
    image("main", "02-stair.jpg", "The curving stair"),
    image("main", "03-living-room.jpg", "The living room"),
    image("main", "04-study.jpg", "The study and fireplace"),
    image("main", "05-dining.jpg", "The dining room"),
    image("main", "06-kitchen.jpg", "The kitchen"),
    image("main", "07-family-room.jpg", "The family room under skylights"),
    image("main", "08-pool.jpg", "The pool garden"),
    image("main", "09-loggia.jpg", "The loggia"),
    image("main", "10-parterre.jpg", "The parterre garden"),
  ],
};
