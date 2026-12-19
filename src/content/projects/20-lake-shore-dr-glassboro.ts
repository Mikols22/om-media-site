import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/20-lake-shore-dr-glassboro";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/20-lake-shore-dr-glassboro/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/20-lake-shore-dr-glassboro.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "20-lake-shore-dr-glassboro",
  title: "20 Lake Shore Dr, Glassboro",
  description:
    "A lakefront colonial in Glassboro with a two-storey foyer, a pool, and a stone patio with an outdoor fireplace pavilion over the water.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-03-09",
      source: { system: "hdphotohub", siteId: 222507 },
    },
  ],

  address: "20 Lake Shore Dr, Glassboro, NJ",
  locality: "Glassboro, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Joe Eubanks",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A big family house backing onto a lake: a two-storey foyer and family room, a maple kitchen, a primary suite with a soaking tub, and out back a pool, stone terraces and a pavilion with an outdoor fireplace.",
  ],

  images: [
    image("main", "01-front.jpg", "The house on its corner lot"),
    image("main", "02-foyer.jpg", "The two-storey foyer"),
    image("main", "03-family-room.jpg", "The family room and fireplace"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "06-primary-bath.jpg", "The primary bath"),
    image("main", "07-pavilion.jpg", "The outdoor fireplace pavilion"),
    image("main", "08-patio.jpg", "The patio and fire pit"),
    image("main", "09-lake.jpg", "The lake behind the house"),
    image("main", "10-rear.jpg", "The house and pool from the garden"),
  ],
};
