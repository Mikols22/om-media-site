import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1343-waverly-rd-gladwyne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1343-waverly-rd-gladwyne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1343-waverly-rd-gladwyne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1343-waverly-rd-gladwyne",
  title: "1343 Waverly Rd, Gladwyne",
  description:
    "A stone estate in Gladwyne behind iron gates — a pool and pavilion, a putting green, a sports court and formal gardens.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-05-19",
      source: { system: "hdphotohub", siteId: 2165893 },
    },
  ],

  address: "1343 Waverly Rd, Gladwyne, PA",
  locality: "Gladwyne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Estate photography is mostly about the grounds, and these are remarkable: gated stone front, a pool with a stone pavilion, a putting green, a sports court and acres of lawn. The aerials put it all on one page; inside, the rooms are bright and formal.",
  ],

  images: [
    image("main", "01-gates.jpg", "The house through its gates"),
    image("main", "02-front.jpg", "The stone front"),
    image("main", "03-pavilion.jpg", "The pool pavilion"),
    image("main", "04-pool.jpg", "The pool and pavilion"),
    image("main", "05-aerial.jpg", "The estate from the air"),
    image("main", "06-putting-green.jpg", "The putting green"),
    image("main", "07-foyer.jpg", "The foyer"),
    image("main", "08-family-room.jpg", "The family room"),
    image("main", "09-kitchen.jpg", "The kitchen"),
    image("main", "10-great-room.jpg", "The great room"),
  ],
};
