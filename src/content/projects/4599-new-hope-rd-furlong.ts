import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4599-new-hope-rd-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4599-new-hope-rd-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4599-new-hope-rd-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4599-new-hope-rd-furlong",
  title: "4599 New Hope Rd, Furlong",
  description:
    "A stone and stucco house on a hilltop lot in Furlong, with a two-storey family room and views over the Bucks County countryside.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-07-24",
      source: { system: "hdphotohub", siteId: 2404361 },
    },
  ],

  address: "4599 New Hope Rd, Furlong, PA",
  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Patrick Mencel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The setting is the story — the house sits high on a big lot with views over farmland — so the set opens at sunset and returns to the air later. Inside, a two-storey family room with a stone fireplace and a cherry kitchen are the main rooms.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The house at sunset"),
    image("main", "02-front.jpg", "The house across its lawn"),
    image("main", "03-foyer.jpg", "The foyer and stair"),
    image("main", "04-living-room.jpg", "The living room"),
    image("main", "05-dining.jpg", "The dining room"),
    image("main", "06-family-room.jpg", "The two-storey family room and stone fireplace"),
    image("main", "07-kitchen.jpg", "The kitchen"),
    image("main", "08-deck.jpg", "The deck"),
    image("main", "09-aerial.jpg", "The house on its hill from the air"),
    image("main", "10-aerial-wide.jpg", "The house and the countryside around it"),
  ],
};
