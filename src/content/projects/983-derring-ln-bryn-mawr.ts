import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/983-derring-ln-bryn-mawr";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/983-derring-ln-bryn-mawr/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/983-derring-ln-bryn-mawr.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "983-derring-ln-bryn-mawr",
  title: "983 Derring Ln, Bryn Mawr",
  description:
    "A French country house on a wooded lot in Bryn Mawr — a library, a bright kitchen, a deck with an outdoor kitchen, and a big lawn.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-09-11",
      source: { system: "hdphotohub", siteId: 2520316 },
    },
  ],

  address: "983 Derring Ln, Bryn Mawr, PA",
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
    "A family house on a generous, private lot, which the aerials show off. Inside, the rooms are colourful and comfortable — a living room with a white piano, a library with built-ins, a bright kitchen opening onto the deck.",
  ],

  images: [
    image("main", "01-front.jpg", "The house among its trees"),
    image("main", "02-foyer.jpg", "The foyer and stair"),
    image("main", "03-living-room.jpg", "The living room and its piano"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-library.jpg", "The library"),
    image("main", "07-deck.jpg", "The deck and outdoor kitchen"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-aerial.jpg", "The house and lawn from the air"),
  ],
};
