import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/beach-house-ocean-city-dl-miner";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/beach-house-ocean-city-dl-miner/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/beach-house-ocean-city-dl-miner.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "beach-house-ocean-city-dl-miner",
  title: "A Beach House — Ocean City (D.L. Miner)",
  description:
    "A D.L. Miner Construction house in Ocean City — double porches, a white oak stair, and a bright kitchen in white and brass.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2022-05-03",
      source: { system: "hdphotohub", siteId: 543795 },
    },
  ],

  locality: "Ocean City, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "D.L. Miner Construction",
      role: "Builder",
    },
  ],

  intro: [
    "The house is classic Jersey shore: two deep porches facing the street, cedar shingle and white trim. Inside it is bright white with white oak floors and an oak-capped stair, and the builder's finish carpentry is in the built-ins around the fireplace and the panelled kitchen.",
    "It is photographed simply and evenly — a light, clean house shot the way someone would actually see it on a summer morning.",
  ],

  images: [
    image("main", "01-street.jpg", "The house on its corner"),
    image("main", "02-front.jpg", "The double porches"),
    image("main", "03-stair.jpg", "The oak-capped stair"),
    image("main", "04-living-room.jpg", "Living room with built-ins around the fireplace"),
    image("main", "05-great-room.jpg", "The great room and kitchen"),
    image("main", "06-kitchen.jpg", "The kitchen island"),
    image("main", "07-kitchen-wide.jpg", "The kitchen and its lantern pendant"),
    image("main", "08-bedroom.jpg", "A bedroom in blue and white"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom and balcony"),
    image("main", "10-roof-deck.jpg", "The roof deck over the town"),
  ],
};
