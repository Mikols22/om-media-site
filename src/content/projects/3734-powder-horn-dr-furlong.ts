import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3734-powder-horn-dr-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3734-powder-horn-dr-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3734-powder-horn-dr-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3734-powder-horn-dr-furlong",
  title: "3734 Powder Horn Dr, Furlong",
  description:
    "A brick-front colonial in Furlong with a curving stair, a two-storey family room and a cherry kitchen.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-07-15",
      source: { system: "hdphotohub", siteId: 1602001 },
    },
  ],

  address: "3734 Powder Horn Dr, Furlong, PA",
  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stacy Hilman",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A traditional family house with a big, bright core: a curving stair, a cherry kitchen open to the breakfast room, and a two-storey family room with a wall of windows.",
  ],

  images: [
    image("main", "01-front.jpg", "The brick-front house"),
    image("main", "02-stair.jpg", "The curving stair"),
    image("main", "03-music-room.jpg", "The music room"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-family-room.jpg", "The two-storey family room"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-rear.jpg", "The back of the house"),
  ],
};
