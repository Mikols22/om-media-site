import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/840-harriton-rd-bryn-mawr";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/840-harriton-rd-bryn-mawr/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/840-harriton-rd-bryn-mawr.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "840-harriton-rd-bryn-mawr",
  title: "840 Harriton Rd, Bryn Mawr",
  description:
    "A stone manor house on a wooded acre in Bryn Mawr — formal rooms, a white kitchen, a lower level with a bar and theatre, and a pool.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-03-31",
      source: { system: "hdphotohub", siteId: 2894345 },
    },
  ],

  address: "840 Harriton Rd, Bryn Mawr, PA",
  locality: "Bryn Mawr, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A traditional Main Line house photographed in early spring, when the gardens are starting and the light is soft. The set moves from the formal front rooms to the white kitchen and family room, then down to a lower level built for entertaining, and finishes at the pool and from the air, where the size of the lot is clear.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone house and its gardens"),
    image("main", "02-entrance.jpg", "The front door between columns"),
    image("main", "03-foyer.jpg", "The foyer and stair"),
    image("main", "04-living-room.jpg", "The living room"),
    image("main", "05-dining.jpg", "The dining room"),
    image("main", "06-kitchen.jpg", "The kitchen and its island"),
    image("main", "07-family-room.jpg", "The family room"),
    image("main", "08-primary-bath.jpg", "The primary bath"),
    image("main", "09-bar.jpg", "The lower-level bar"),
    image("main", "10-cinema.jpg", "The home theater"),
    image("main", "11-pool.jpg", "The pool and the back of the house"),
    image("main", "12-aerial.jpg", "The house and pool from the air"),
  ],
};
