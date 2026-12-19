import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/888-gainsway-rd-morrisville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/888-gainsway-rd-morrisville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/888-gainsway-rd-morrisville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "888-gainsway-rd-morrisville",
  title: "888 Gainsway Rd, Morrisville",
  description:
    "A colonial in Morrisville with a curving stair, a timber-ceilinged family room and a landscaped patio garden.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-09-12",
      source: { system: "hdphotohub", siteId: 2521087 },
    },
  ],

  address: "888 Gainsway Rd, Morrisville, PA",
  locality: "Morrisville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mary Mazza",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The gardens are the standout, a stone patio wrapped in planting and a wide lawn, so they get generous frames. Inside, the curving stair, the timber-ceilinged family room with its stone fireplace and the bright kitchen carry the house.",
  ],

  images: [
    image("main", "01-front.jpg", "The house across its gardens"),
    image("main", "02-foyer.jpg", "The foyer and its curving stair"),
    image("main", "03-living-room.jpg", "The living room"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-family-room.jpg", "The family room under a timber ceiling"),
    image("main", "06-dining.jpg", "The dining room"),
    image("main", "07-primary-bath.jpg", "The primary bath"),
    image("main", "08-patio.jpg", "The garden patio"),
    image("main", "09-rear.jpg", "The back of the house"),
  ],
};
