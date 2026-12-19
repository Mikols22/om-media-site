import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1176-river-rd-ewing-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1176-river-rd-ewing-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1176-river-rd-ewing-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1176-river-rd-ewing-township",
  title: "1176 River Rd, Ewing Township",
  description:
    "A stone-and-stucco house in Ewing above the Delaware — a cherry kitchen with two islands, a family room and primary suite with stone fireplaces, and a home theatre.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-04-20",
      source: { system: "hdphotohub", siteId: 245427 },
    },
  ],

  address: "1176 River Rd, Ewing Township, NJ",
  locality: "Ewing Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Maryanne Gallagher",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A large house above the river road with the Delaware just below, shot in spring. Inside: a two-storey foyer with an inlaid floor, a big cherry kitchen, stone fireplaces in the family room and primary suite, and a lower level with a theatre and gym.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The house above the river road"),
    image("main", "02-river.jpg", "The Delaware from above"),
    image("main", "03-front.jpg", "The house and its terraced lawn"),
    image("main", "04-foyer.jpg", "The foyer and stair"),
    image("main", "05-family-room.jpg", "The family room and stone fireplace"),
    image("main", "06-kitchen.jpg", "The kitchen and dining area"),
    image("main", "07-kitchen-island.jpg", "The kitchen islands"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom and fireplace"),
    image("main", "09-primary-bath.jpg", "The primary bath"),
    image("main", "10-theater.jpg", "The home theatre"),
  ],
};
