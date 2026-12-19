import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2-cedar-ln-erwinna";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2-cedar-ln-erwinna/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2-cedar-ln-erwinna.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2-cedar-ln-erwinna",
  title: "2 Cedar Ln, Erwinna",
  description:
    "A white European-style house on a wooded, gated lot in Erwinna — a vaulted great room with a wall of windows, a beamed kitchen and a library.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-01-20",
      source: { system: "hdphotohub", siteId: 2758823 },
    },
  ],

  address: "2 Cedar Ln, Erwinna, PA",
  locality: "Erwinna, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Evan Walton",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The house sits behind iron gates in the woods, and it was photographed after a snowfall that suits its white stucco. Inside, the great room is the moment — a vaulted ceiling, a wall of arched windows and a stone fireplace — and the beamed kitchen and library carry the same warmth through the rest of the house.",
  ],

  images: [
    image("main", "01-front.jpg", "The house in the snow"),
    image("main", "02-entrance.jpg", "The arched front door"),
    image("main", "03-gates.jpg", "The entrance gates"),
    image("main", "04-great-room.jpg", "The great room under a vaulted ceiling"),
    image("main", "05-fireplace.jpg", "The stone fireplace and arched cabinets"),
    image("main", "06-dining.jpg", "The dining room"),
    image("main", "07-kitchen.jpg", "The kitchen under timber beams"),
    image("main", "08-library.jpg", "The library"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-primary-bath.jpg", "The primary bath"),
    image("main", "11-treehouse.jpg", "A treehouse in the woods"),
  ],
};
