import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/beach-house-sea-isle-city";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/beach-house-sea-isle-city/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/beach-house-sea-isle-city.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "beach-house-sea-isle-city",
  title: "A Beach House — Sea Isle City",
  description:
    "A new house on the dunes at Sea Isle City — built by McLaughlin Construction, cabinetry by Hargest, interiors by Outside Interiors.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-09-17",
      source: { system: "hdphotohub", siteId: 2465854 },
    },
  ],

  locality: "Sea Isle City, NJ",

  industries: ["interior-design", "commercial"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Allison Morgan",
      role: "Interior Designer",
      company: "Outside Interiors",
    },
    {
      name: "McLaughlin Construction",
      role: "Builder",
    },
    {
      name: "Hargest Cabinetry",
      role: "Cabinetmaker",
    },
  ],

  intro: [
    "The house sits right on the dune line with the ocean behind it, so the exteriors are taken from the air and from the street at an angle that keeps both the building and the beach in frame. The deck, with its glass rail and outdoor kitchen, is the room the house was built around.",
    "Inside, the designer leaned on pattern — a botanical wallpaper in the dining room, a deep blue paper in the powder room, a green vanity, bunk rooms for a crowd — and the set gives each of those a frame of its own between the wide shots of the main floor.",
  ],

  images: [
    image("main", "01-front.jpg", "The house over the dunes from the street"),
    image("main", "02-aerial.jpg", "The house and its decks from the air"),
    image("main", "03-deck.jpg", "The covered deck over the dunes"),
    image("main", "04-deck-view.jpg", "Looking from the deck across the dunes to the ocean"),
    image("main", "05-living-room.jpg", "Living room under a woven pendant"),
    image("main", "06-great-room.jpg", "The great room with a linear fireplace"),
    image("main", "07-dining.jpg", "Dining room with a botanical mural"),
    image("main", "08-powder-room.jpg", "A powder room in deep blue paper and brass"),
    image("main", "09-green-vanity.jpg", "A green vanity under a round mirror"),
    image("main", "10-bunk-room.jpg", "A bunk room in navy plaid"),
    image("main", "11-plunge-pool.jpg", "The plunge pool in the side garden"),
  ],
};
