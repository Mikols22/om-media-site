import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6677-upper-york-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6677-upper-york-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6677-upper-york-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6677-upper-york-rd-new-hope",
  title: "6677 Upper York Rd, New Hope",
  description:
    "A stone farm in New Hope with a barn, stables, paddocks, a riding ring, a tennis court, a pool — and llamas.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-09-15",
      source: { system: "hdphotohub", siteId: 1140910 },
    },
  ],

  address: "6677 Upper York Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A working gentleman's farm photographed in full autumn colour: a stone farmhouse, stone and board barns, paddocks, a riding ring, a tennis court and a pool. The llamas and goats were part of the property, so they're in the set too.",
  ],

  images: [
    image("main", "01-farm.jpg", "The farm and its buildings"),
    image("main", "02-house.jpg", "The stone farmhouse"),
    image("main", "03-entrance.jpg", "The arched entrance"),
    image("main", "04-tennis.jpg", "The tennis court from above"),
    image("main", "05-aerial.jpg", "The farm in autumn from the air"),
    image("main", "06-pool.jpg", "The pool"),
    image("main", "07-barn.jpg", "The stone and board barn"),
    image("main", "08-llama.jpg", "A llama in the paddock"),
    image("main", "09-riding-ring.jpg", "The riding ring"),
    image("main", "10-paddocks.jpg", "The paddocks in autumn"),
  ],
};
