import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/46-black-rock-rd-morrisville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/46-black-rock-rd-morrisville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/46-black-rock-rd-morrisville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "46-black-rock-rd-morrisville",
  title: "46 Black Rock Rd, Morrisville",
  description:
    "A ranch house on a big lot in Morrisville with a sunroom, a family room with a brick fireplace, and a pool in the back yard.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-07-01",
      source: { system: "hdphotohub", siteId: 2342477 },
    },
  ],

  address: "46 Black Rock Rd, Morrisville, PA",
  locality: "Morrisville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A single-storey house with room to spread out: a sunroom, a family room around a brick fireplace, a skylit kitchen, and a big, fenced back yard with a pool.",
  ],

  images: [
    image("main", "01-drive.jpg", "The house and its drive"),
    image("main", "02-front.jpg", "The ranch house among its trees"),
    image("main", "03-living-room.jpg", "The living room"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-dining.jpg", "The dining room"),
    image("main", "06-family-room.jpg", "The family room and brick fireplace"),
    image("main", "07-sunroom.jpg", "The sunroom"),
    image("main", "08-pool.jpg", "The pool and back yard"),
    image("main", "09-aerial.jpg", "The house from above"),
  ],
};
