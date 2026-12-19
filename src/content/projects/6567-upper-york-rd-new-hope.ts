import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6567-upper-york-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6567-upper-york-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6567-upper-york-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6567-upper-york-rd-new-hope",
  title: "6567 Upper York Rd, New Hope",
  description:
    "A farmhouse on a wooded hillside in New Hope — a vaulted dining room, a kitchen under an arched window, a wine room, and stone patios in the garden.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-07-02",
      source: { system: "hdphotohub", siteId: 2304279 },
    },
  ],

  address: "6567 Upper York Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Jenna Busik",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The setting is a gardener's — mature planting, stone walls and patios stepping down the hill — and the house is full of light, with a vaulted dining room and a kitchen under a big arched window. A wine room behind barn doors is the surprise.",
  ],

  images: [
    image("main", "01-front.jpg", "The house on its hillside"),
    image("main", "02-garden.jpg", "The house among the gardens"),
    image("main", "03-living-room.jpg", "The living room and stone fireplace"),
    image("main", "04-dining.jpg", "The dining room under its vaulted ceiling"),
    image("main", "05-kitchen.jpg", "The kitchen under an arched window"),
    image("main", "06-wine-room.jpg", "The wine room"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-patio.jpg", "The stone patio"),
    image("main", "09-lower-porch.jpg", "The covered lower porch"),
    image("main", "10-aerial.jpg", "The house in the trees from the air"),
  ],
};
