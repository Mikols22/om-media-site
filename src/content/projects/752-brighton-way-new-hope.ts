import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/752-brighton-way-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/752-brighton-way-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/752-brighton-way-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "752-brighton-way-new-hope",
  title: "752 Brighton Way, New Hope",
  description:
    "A colonial in New Hope with a freeform pool and waterfall, a cherry kitchen, and a lower level with a games room and home theatre.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-09-20",
      source: { system: "hdphotohub", siteId: 1134127 },
    },
  ],

  address: "752 Brighton Way, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A family house with a resort-style back yard — a freeform pool with a stone waterfall, a patio and umbrellas — and a lower level built for fun, with a billiards room and a home theatre.",
  ],

  images: [
    image("main", "01-front.jpg", "The colonial"),
    image("main", "02-pool.jpg", "The pool and patio"),
    image("main", "03-waterfall.jpg", "The pool and its waterfall"),
    image("main", "04-office.jpg", "The home office"),
    image("main", "05-living-room.jpg", "The living room"),
    image("main", "06-kitchen.jpg", "The kitchen"),
    image("main", "07-family-room.jpg", "The family room"),
    image("main", "08-games-room.jpg", "The lower-level games room"),
    image("main", "09-theater.jpg", "The home theater"),
    image("main", "10-aerial.jpg", "The house and pool from the air"),
  ],
};
