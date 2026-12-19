import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2-holly-cir-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2-holly-cir-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2-holly-cir-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2-holly-cir-newtown",
  title: "2 Holly Cir, Newtown",
  description:
    "A townhouse in Newtown with a white kitchen, a fireplace in the living room, and a fenced patio.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-12-21",
      source: { system: "hdphotohub", siteId: 2718290 },
    },
  ],

  address: "2 Holly Cir, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A move-in-ready townhouse photographed empty and bright: hardwood floors through the main level, a white kitchen, a brick fireplace, and a private patio out the back.",
  ],

  images: [
    image("main", "01-front.jpg", "The townhouse and its garage"),
    image("main", "02-foyer.jpg", "The entry and stair"),
    image("main", "03-kitchen.jpg", "The kitchen"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-living-room.jpg", "The living room and fireplace"),
    image("main", "06-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "07-primary-bath.jpg", "The primary bath"),
    image("main", "08-bath.jpg", "A bath in navy"),
    image("main", "09-patio.jpg", "The patio and string lights"),
  ],
};
