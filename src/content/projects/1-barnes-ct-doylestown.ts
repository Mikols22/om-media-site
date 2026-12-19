import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1-barnes-ct-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1-barnes-ct-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1-barnes-ct-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1-barnes-ct-doylestown",
  title: "1 Barnes Ct, Doylestown",
  description:
    "An old house in Doylestown borough with a walk-in fireplace, a sunroom and a private garden.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-08-18",
      source: { system: "hdphotohub", siteId: 2471474 },
    },
  ],

  address: "1 Barnes Ct, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mary Ellen O'Brien",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A historic house within walking distance of town. The living room's walk-in fireplace and the panelled woodwork are its character, and the sunroom and the garden out back are what make it easy to live in.",
  ],

  images: [
    image("main", "01-front.jpg", "The yellow house on its street"),
    image("main", "02-sunroom.jpg", "The sunroom"),
    image("main", "03-living-room.jpg", "The living room and its walk-in fireplace"),
    image("main", "04-dining.jpg", "The dining nook"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-bedroom.jpg", "A bedroom"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-garden.jpg", "The garden"),
  ],
};
