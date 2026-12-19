import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1440-cloverly-ln-jenkintown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1440-cloverly-ln-jenkintown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1440-cloverly-ln-jenkintown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1440-cloverly-ln-jenkintown",
  title: "1440 Cloverly Ln, Jenkintown",
  description:
    "A stone house on a wooded hillside in Jenkintown — a coffered, panelled library, a crystal-lit stair hall and stone fireplaces.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-03-16",
      source: { system: "hdphotohub", siteId: 891003 },
    },
  ],

  address: "1440 Cloverly Ln, Jenkintown, PA",
  locality: "Jenkintown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Ryan Cortez",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A grand old stone house among mature trees. The rooms are full of craft — a mahogany-panelled library under a coffered ceiling, a stair hall hung with a crystal chandelier, stone fireplaces — and the aerials show it on its hillside.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The stone house on its hillside"),
    image("main", "02-front.jpg", "The stone house"),
    image("main", "03-stair.jpg", "The stair and its chandelier"),
    image("main", "04-library.jpg", "The panelled library under a coffered ceiling"),
    image("main", "05-fireplace.jpg", "The library fireplace"),
    image("main", "06-dining.jpg", "The dining room"),
    image("main", "07-kitchen.jpg", "The kitchen"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-family-room.jpg", "The family room"),
    image("main", "10-stone-fireplace.jpg", "The stone fireplace"),
  ],
};
