import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/711-harvest-hill-dr-chalfont";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/711-harvest-hill-dr-chalfont/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/711-harvest-hill-dr-chalfont.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "711-harvest-hill-dr-chalfont",
  title: "711 Harvest Hill Dr, Chalfont",
  description:
    "A sprawling house in Chalfont on a large lot near Lake Galena — a checkerboard foyer, a white kitchen, a pergola patio and long views over fields.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-06-12",
      source: { system: "hdphotohub", siteId: 290310 },
    },
  ],

  address: "711 Harvest Hill Dr, Chalfont, PA",
  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Linda Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A big, light-filled house on open acreage, shot empty and from the air: a black-and-white tiled foyer, a long living room with a fireplace, a white kitchen with a dark island, and a pergola patio looking over lawns toward the lake.",
  ],

  images: [
    image("main", "01-front.jpg", "The house and its gardens"),
    image("main", "02-aerial.jpg", "The house and fields from the air"),
    image("main", "03-view.jpg", "The view toward the lake"),
    image("main", "04-foyer.jpg", "The checkerboard foyer"),
    image("main", "05-living-room.jpg", "The living room and fireplace"),
    image("main", "06-kitchen.jpg", "The kitchen"),
    image("main", "07-great-room.jpg", "The great room"),
    image("main", "08-pergola.jpg", "The pergola and patio"),
    image("main", "09-primary-bath.jpg", "The primary bath"),
    image("main", "10-lower-level.jpg", "The walk-out side"),
  ],
};
