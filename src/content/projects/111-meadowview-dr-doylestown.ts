import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/111-meadowview-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/111-meadowview-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/111-meadowview-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "111-meadowview-dr-doylestown",
  title: "111 Meadowview Dr, Doylestown",
  description:
    "A large house on acreage in Doylestown with a pool and a barn that holds a full indoor basketball court.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-06-04",
      source: { system: "hdphotohub", siteId: 2182876 },
    },
  ],

  address: "111 Meadowview Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The barn is the headline: a full-height indoor basketball court with a loft above it, built to match the house. The rest is the estate — a gravel drive, a pool and terrace, and open land all around, shown from the air.",
  ],

  images: [
    image("main", "01-front.jpg", "The house at the end of its drive"),
    image("main", "02-front-wide.jpg", "The house across the lawn"),
    image("main", "03-gym.jpg", "The barn's indoor basketball court"),
    image("main", "04-barn-loft.jpg", "The barn loft"),
    image("main", "05-barn.jpg", "The barn"),
    image("main", "06-pool.jpg", "The pool and terrace"),
    image("main", "07-pool-wide.jpg", "The pool and pool house"),
    image("main", "08-aerial.jpg", "The house and pool from the air"),
    image("main", "09-aerial-wide.jpg", "The estate in the countryside"),
  ],
};
