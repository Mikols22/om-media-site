import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/480-morris-rd-ambler";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/480-morris-rd-ambler/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/480-morris-rd-ambler.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "480-morris-rd-ambler",
  title: "480 Morris Rd, Ambler",
  description:
    "A stone Italianate house in Ambler on landscaped grounds — a long veranda, ornate plasterwork, a big white kitchen and a pool.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-04-30",
      source: { system: "hdphotohub", siteId: 1436573 },
    },
  ],

  address: "480 Morris Rd, Ambler, PA",
  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Melissa Klick",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A rare 19th-century Italianate house, restored and photographed in late spring. The veranda runs the length of the front; inside, the plasterwork, marble fireplaces and an oval stair that spirals up through the house are the details that make it.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The Italianate house and its grounds from the air"),
    image("main", "02-front.jpg", "The stone front and its veranda"),
    image("main", "03-veranda.jpg", "The veranda"),
    image("main", "04-foyer.jpg", "The foyer"),
    image("main", "05-living-room.jpg", "The living room"),
    image("main", "06-dining.jpg", "The dining room"),
    image("main", "07-kitchen.jpg", "The kitchen"),
    image("main", "08-stair.jpg", "The stair from above"),
    image("main", "09-primary-bath.jpg", "The primary bath"),
    image("main", "10-pool.jpg", "The pool from an upstairs window"),
  ],
};
