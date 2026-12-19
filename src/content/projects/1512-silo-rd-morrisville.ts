import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1512-silo-rd-morrisville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1512-silo-rd-morrisville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1512-silo-rd-morrisville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1512-silo-rd-morrisville",
  title: "1512 Silo Rd, Morrisville",
  description:
    "A brick colonial on a wooded lot in Morrisville — a curving stair, a family room with a brick fireplace, a sunroom and a deck.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-06-07",
      source: { system: "hdphotohub", siteId: 2281390 },
    },
  ],

  address: "1512 Silo Rd, Morrisville, PA",
  locality: "Morrisville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A traditional family house with lots of space: formal rooms, a big white kitchen, a family room around a brick fireplace, a skylit sunroom, a games room downstairs, and a deck over the yard.",
  ],

  images: [
    image("main", "01-front.jpg", "The brick colonial"),
    image("main", "02-foyer.jpg", "The foyer and curving stair"),
    image("main", "03-living-room.jpg", "The living room"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-family-room.jpg", "The family room and brick fireplace"),
    image("main", "07-sunroom.jpg", "The sunroom"),
    image("main", "08-lower-level.jpg", "The lower-level games room"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-deck.jpg", "The deck"),
  ],
};
