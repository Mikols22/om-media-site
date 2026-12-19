import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/460-mallard-cir-blue-bell";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/460-mallard-cir-blue-bell/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/460-mallard-cir-blue-bell.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "460-mallard-cir-blue-bell",
  title: "460 Mallard Cir, Blue Bell",
  description:
    "A brick colonial in Blue Bell — a great room with a stone fireplace and arched windows, a panelled library and a cherry kitchen.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-08-05",
      source: { system: "hdphotohub", siteId: 683813 },
    },
  ],

  address: "460 Mallard Cir, Blue Bell, PA",
  locality: "Blue Bell, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A substantial brick house on a large lot: a sweeping foyer stair, a vaulted great room with a stone fireplace, a library lined in wood, a cherry kitchen and a finished lower level with a theatre and gym.",
  ],

  images: [
    image("main", "01-front.jpg", "The brick house and its drive"),
    image("main", "02-aerial.jpg", "The house in its grounds from the air"),
    image("main", "03-foyer.jpg", "The foyer and stair"),
    image("main", "04-living-room.jpg", "The living room"),
    image("main", "05-dining.jpg", "The dining room"),
    image("main", "06-great-room.jpg", "The great room and stone fireplace"),
    image("main", "07-library.jpg", "The panelled library"),
    image("main", "08-kitchen.jpg", "The kitchen"),
    image("main", "09-great-room-above.jpg", "The great room from the gallery"),
    image("main", "10-lower-level.jpg", "The lower level"),
  ],
};
