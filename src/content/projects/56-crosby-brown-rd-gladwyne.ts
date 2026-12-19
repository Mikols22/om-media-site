import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/56-crosby-brown-rd-gladwyne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/56-crosby-brown-rd-gladwyne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/56-crosby-brown-rd-gladwyne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "56-crosby-brown-rd-gladwyne",
  title: "56 Crosby Brown Rd, Gladwyne",
  description:
    "A stone Tudor estate in Gladwyne — a vaulted loggia, a great hall with a minstrel's gallery, a carved kitchen, and grounds lit at dusk.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-10-23",
      source: { system: "hdphotohub", siteId: 1177844 },
    },
  ],

  address: "56 Crosby Brown Rd, Gladwyne, PA",
  locality: "Gladwyne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Franz Rabauer",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A house on the scale of a small castle, photographed at dusk from the air and then room by room: a vaulted stone loggia, a great hall with a gallery, a dining room under beams with tapestries on the walls, a carved dark-wood kitchen. The interiors are full of collections and the photographs are lit to keep their warmth.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The stone manor at dusk from the air"),
    image("main", "02-courtyard.jpg", "The courtyard and lawn"),
    image("main", "03-front.jpg", "The stone front"),
    image("main", "04-loggia.jpg", "The loggia"),
    image("main", "05-stair.jpg", "The stair hall"),
    image("main", "06-great-hall.jpg", "The great hall"),
    image("main", "07-dining.jpg", "The dining room"),
    image("main", "08-family-room.jpg", "The family room"),
    image("main", "09-kitchen.jpg", "The kitchen"),
    image("main", "10-stair-from-above.jpg", "The stair from above"),
  ],
};
